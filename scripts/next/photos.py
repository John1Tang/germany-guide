"""Make small WebP copies of every photo one country uses, into next/img/<cc>/.

Usage: python scripts/next/photos.py <de|cn|us|es|it|ru|uk> [--part i/n]

Widths: street view 480 and 800, city-life 800, sights and food 480, famous
portraits 240; a photo in two roles gets both. Never upscaled (a narrower source
is used once at its own width). A copy that is not smaller in bytes than its
original is not written. Writes next/img/<cc>/manifest.json
({"images/...": [{"src": "img/<cc>/...", "w": W, "h": H}]}) and ATTRIBUTION.md.

The photo paths come from loadCountry() in scripts/next/lib/data.js, so hidden
photos get no copies and replacement photos (next/photos/<cc>/) do. A country
without a config in scripts/next/countries/ is read from its raw data files.

Byte-identical originals share one set of copies, in the union of their widths.
Unchanged photos are skipped (cache in the system temp folder, safe to delete).
--part i/n only encodes slice i of n; a later run without it writes the manifest.
"""
import argparse
import hashlib
import io
import json
import os
import subprocess
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import PIL
from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / "next" / "img"
CACHE = Path(tempfile.gettempdir()) / "germany-guide-photos" / hashlib.sha256(
    str(ROOT).encode("utf-8")).hexdigest()[:12]
QUALITY, METHOD = 75, 6
VERSION = 1  # bump when the encoding steps change
WORKERS = 6

# cc: (data file prefix, global names for data, city life, famous people)
COUNTRIES = {
    cc: (prefix, f"{g}DATA", f"{g}CITY_LIFE", f"{g}FAMOUS_PEOPLE")
    for cc, prefix, g in (
        ("de", "", "GG_"), ("cn", "china-", "GG_CN_"), ("us", "us-", "GG_US_"),
        ("es", "es-", "GG_ES_"), ("it", "it-", "GG_IT_"), ("ru", "ru-", "GG_RU_"),
        ("uk", "uk-", "GG_UK_"))
}
ROLE_WIDTHS = {"street": (480, 800), "life": (800,), "item": (480,), "portrait": (240,)}

LIST_JS = """
const fs = require('fs');
const [cc, prefix, dataName, lifeName, famousName] = process.argv.slice(1);
let data, life, famous;
if (fs.existsSync('scripts/next/countries/' + cc + '.js')) {
  const pack = require('./scripts/next/lib/data.js').loadCountry(cc);
  data = pack.DATA; life = pack.LIFE; famous = pack.FAMOUS;
} else {
  global.window = {};
  for (const f of ['data', 'city-life', 'famous-people'])
    (0, eval)(fs.readFileSync('js/' + (prefix || '') + f + '.js', 'utf8'));
  data = window[dataName]; life = window[lifeName]; famous = window[famousName];
}
const uses = [], seen = new Set();
const add = (o, role, name, place) => {
  if (!o) return;
  seen.add(o);
  if (o.img) uses.push({ src: o.img, role, name: name || '', place });
};
for (const kind of ['cities', 'states']) for (const [id, p] of Object.entries(data[kind])) {
  if (p.streetView) add(p.streetView, 'street', p.streetView.titleEn || p.streetView.title, id);
  for (const k of ['sights', 'food']) for (const it of p[k] || []) add(it, 'item', it.name, id);
}
for (const [id, c] of Object.entries(life))
  for (const k of ['culture', 'politics', 'people', 'housing', 'education']) add(c[k], 'life', k, id);
for (const [id, c] of Object.entries(famous))
  for (const s of c.spans || []) for (const p of s.people || []) add(p, 'portrait', p.name, id);
const unknown = [];
let empty = 0;
(function walk(o, at) {
  if (!o || typeof o !== 'object') return;
  if ('img' in o) { if (!seen.has(o)) unknown.push(at); else if (!o.img) empty++; }
  for (const [k, v] of Object.entries(o)) walk(v, at + '.' + k);
})({ data, life, famous }, '');
process.stdout.write(JSON.stringify({ uses, unknown, empty }));
"""


def collect(cc):
    """({image path: set of target widths}, listing) for one country."""
    listing = json.loads(subprocess.run(
        ["node", "-e", LIST_JS, "--", cc, *COUNTRIES[cc]], cwd=ROOT, check=True,
        capture_output=True, encoding="utf-8").stdout)
    if listing["unknown"]:
        raise SystemExit(f"img values not collected: {listing['unknown'][:10]}")
    targets = {}
    for use in listing["uses"]:
        targets.setdefault(use["src"], set()).update(ROLE_WIDTHS[use["role"]])
    return targets, listing


def stem_for(cc, src):
    """Output name without width; the folders stay in it (many files are called alike)."""
    if src.startswith("next/photos/"):
        return "new-" + Path(src).stem
    parts = list(Path(src).with_suffix("").parts[1:])
    if len(parts) > 1 and parts[0] == cc:
        del parts[0]
    return "-".join(parts)


def load(path, largest):
    """(upright sRGB image, maybe decoded at reduced size; upright source size)."""
    with Image.open(path) as opened:
        width, height = opened.size
        if opened.getexif().get(0x0112, 1) in (5, 6, 7, 8):
            width, height = height, width
        # JPEG shortcut: decode smaller, but keep at least twice the largest target
        opened.draft(None, (2 * largest, 2 * largest))
        icc = opened.info.get("icc_profile")
        im = ImageOps.exif_transpose(opened)
        alpha = "A" in im.getbands() or "transparency" in im.info
        mode = "RGBA" if alpha else "RGB"
        if icc and im.mode in ("RGB", "RGBA", "CMYK", "L"):
            try:
                return ImageCms.profileToProfile(
                    im, ImageCms.ImageCmsProfile(io.BytesIO(icc)),
                    ImageCms.createProfile("sRGB"), outputMode=mode), (width, height)
            except ImageCms.PyCMSError:
                pass  # profile does not fit the pixel mode: plain conversion
        return im.convert(mode), (width, height)


def sha(data):
    return hashlib.sha256(data).hexdigest()


def write_atomic(path, data):
    tmp = path.with_name(f"{path.name}.{os.getpid()}.tmp")
    tmp.write_bytes(data)
    os.replace(tmp, path)


def convert(cc, src, widths, stem, cache_file):
    """Worker: make one photo's copies unless the cache says they are current."""
    Image.MAX_IMAGE_PIXELS = None  # local, trusted originals
    path, out = ROOT / src, IMG / cc
    if not path.is_file():
        return {"src": src, "missing": True}
    raw = path.read_bytes()
    key = [sha(raw), sorted(widths), QUALITY, METHOD, VERSION, PIL.__version__, stem]
    try:
        entry = json.loads(cache_file.read_text(encoding="utf-8"))
        if entry["key"] == key and all(
                (out / v["name"]).is_file() and sha((out / v["name"]).read_bytes()) == v["sha"]
                for v in entry["variants"]):
            return {**entry, "src": src, "encoded": False}
    except (OSError, ValueError, KeyError):
        pass
    im, (width, height) = load(path, max(widths))
    variants, skipped = [], []
    for w in sorted({min(t, width) for t in widths}):
        h = max(1, round(height * w / width))
        buf = io.BytesIO()
        resized = im if (w, h) == im.size else im.resize((w, h), Image.LANCZOS)
        resized.save(buf, "WEBP", quality=QUALITY, method=METHOD)
        data = buf.getvalue()
        if len(data) >= len(raw):
            skipped.append(f"{src} @ {w} ({len(data)} >= {len(raw)} bytes)")
            continue
        name = f"{stem}-{w}.webp"
        write_atomic(out / name, data)
        variants.append({"name": name, "w": w, "h": h, "bytes": len(data), "sha": sha(data)})
    entry = {"key": key, "bytes": len(raw), "variants": variants, "skipped": skipped}
    write_atomic(cache_file, json.dumps(entry).encode("utf-8"))
    return {**entry, "src": src, "encoded": True}


def attribution_rows():
    """{image path: its table row from images/ATTRIBUTION.md}; rows may span lines."""
    rows, pending = {}, None
    for line in (ROOT / "images" / "ATTRIBUTION.md").read_text(encoding="utf-8").splitlines():
        if line.startswith("| `images/"):
            pending = line
        elif pending is not None:
            pending += "\n" + line
        if pending is not None and pending.rstrip().endswith("|"):
            rows[pending.split("`")[1]] = pending.rstrip()
            pending = None
    return rows


def table_row(path, title, page, licence, url, author, changes="none"):
    cell = lambda text: str(text).replace("|", "/").replace("[", "(").replace("]", ")")
    return "| `{}` | [{}]({}) | [{}]({}){} | {} |".format(
        path, cell(title), page.replace("(", "%28").replace(")", "%29"), cell(licence), url or page,
        "" if changes == "none" else "; " + changes, cell(author))


def supplement_rows(cc):
    """{image path: table row} from scripts/next/countries/<cc>-attribution.json, which completes
    rows that images/ATTRIBUTION.md leaves without an author or a link."""
    extra = ROOT / "scripts" / "next" / "countries" / f"{cc}-attribution.json"
    if not extra.is_file():
        return {}
    return {path: table_row(path, c["title"], c["page"], c["licence"], c["licenceUrl"], c["author"])
            for path, c in json.loads(extra.read_text(encoding="utf-8")).items()}


def replacement_rows(cc):
    """{image path: table row} for the replacement photos in next/photos/<cc>/."""
    credits = ROOT / "next" / "photos" / cc / "credits.json"
    if not credits.is_file():
        return {}
    return {c["file"]: table_row(c["file"], c["title"], c["page"], c["licence"], c["licenceUrl"],
                                 c["author"], c["changes"])
            for c in json.loads(credits.read_text(encoding="utf-8"))}


def write_attribution(cc, photos):
    rows = {**attribution_rows(), **supplement_rows(cc), **replacement_rows(cc)}
    found = [rows[src] for src in photos if src in rows]
    missing = [src for src in photos if src not in rows]
    # "| file | source | license | author |": an empty cell is a gap, not a credit
    gaps = [src for src in photos if src in rows and not all(
        cell.strip() for cell in rows[src].rsplit("|", 3)[-3:-1])]
    text = [
        "# Image attribution (resized copies)", "",
        "The files in this folder are resized WebP copies of photos in `images/` and of the",
        f"replacement photos in `next/photos/{cc}/` (named `new-<name>-<width>.webp`). No other",
        "editing was done beyond rotating by EXIF orientation and converting to sRGB.",
        "Each copy keeps the source, author and license of its original, copied below from",
        "`images/ATTRIBUTION.md` or `next/photos/<cc>/credits.json`"
        + (f" (completed from `scripts/next/countries/{cc}-attribution.json`)" if supplement_rows(cc) else "")
        + ". A copy of `images/a/b.jpg` is named `a-b-<width>.webp`",
        "(without the country folder for photos under `images/<country>/`). Byte-identical",
        "originals share one copy, named after the first of them in alphabetical order.", "",
        "| File | Source | License | Author |", "| --- | --- | --- | --- |", *found,
    ]
    if missing:
        text += ["", "## No entry in images/ATTRIBUTION.md", "", *[f"- `{src}`" for src in missing]]
    write_atomic(IMG / cc / "ATTRIBUTION.md", ("\n".join(text) + "\n").encode("utf-8"))
    return missing, gaps


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("cc", choices=COUNTRIES)
    parser.add_argument("--part", metavar="i/n", help="only encode slice i of n")
    args = parser.parse_args()
    cc, start = args.cc, time.monotonic()
    out, cache = IMG / cc, CACHE / cc
    out.mkdir(parents=True, exist_ok=True)
    cache.mkdir(parents=True, exist_ok=True)

    targets, listing = collect(cc)
    groups = {}  # content -> the paths that hold it
    for src in sorted(targets):
        path = ROOT / src
        groups.setdefault(sha(path.read_bytes()) if path.is_file() else src, []).append(src)
    jobs, names, paths = [], {}, {}
    for same in groups.values():
        src = same[0]
        paths[src] = same
        widths = set().union(*(targets[s] for s in same))
        stem = stem_for(cc, src)
        if names.setdefault(stem.lower(), src) != src:
            raise SystemExit(f"Name clash: {src} and {names[stem.lower()]}")
        jobs.append((cc, src, widths, stem, cache / f"{sha(src.encode('utf-8'))[:24]}.json"))
    if args.part:
        i, n = map(int, args.part.split("/"))
        if not 1 <= i <= n:
            raise SystemExit("--part wants i/n with 1 <= i <= n")
        jobs = jobs[i - 1::n]

    results, encoded = [], 0
    with ProcessPoolExecutor(max_workers=min(WORKERS, os.cpu_count() or 1)) as pool:
        for done in as_completed([pool.submit(convert, *job) for job in jobs]):
            results.append(done.result())
            encoded += results[-1].get("encoded", False)
            if len(results) % 100 == 0 or len(results) == len(jobs):
                print(f"{cc}: {len(results)}/{len(jobs)} photos, {encoded} encoded, "
                      f"{time.monotonic() - start:.0f} s", flush=True)
    if args.part:
        return

    results.sort(key=lambda r: r["src"])
    manifest, keep, missing_files, skipped = {}, set(), [], []
    before = after = 0
    for r in results:
        if r.get("missing"):
            missing_files += paths[r["src"]]
            continue
        before += r["bytes"] * len(paths[r["src"]])
        after += sum(v["bytes"] for v in r["variants"])
        skipped += r["skipped"]
        keep.update(v["name"] for v in r["variants"])
        if r["variants"]:
            copies = [
                {"src": f"img/{cc}/{v['name']}", "w": v["w"], "h": v["h"]} for v in r["variants"]]
            manifest.update({src: copies for src in paths[r["src"]]})

    write_atomic(out / "manifest.json", (json.dumps(
        manifest, indent=1, sort_keys=True, ensure_ascii=False) + "\n").encode("utf-8"))
    for stale in [*out.glob("*.webp"), *out.glob("*.tmp")]:
        if stale.name not in keep:
            stale.unlink()
    used_cache = {job[4].name for job in jobs}
    for stale in cache.iterdir():
        if stale.name not in used_cache:
            stale.unlink()
    no_row, gaps = write_attribution(cc, sorted(targets))

    print(f"{cc}: {len(targets)} photos, {len(keep)} WebP files, {len(listing['uses'])} uses, "
          f"{listing['empty']} entries without a photo")
    print(f"originals {before} bytes ({before / 1e6:.1f} MB); copies {after} bytes "
          f"({after / 1e6:.1f} MB)")
    for label, items in (("missing files", missing_files), ("skipped, not smaller", skipped),
                         ("no attribution row", no_row), ("row without license or author", gaps)):
        print(f"{label}: {len(items)}", *items, sep="\n  ")


if __name__ == "__main__":
    main()
