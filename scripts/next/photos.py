"""Make small WebP copies of every photo one country uses, into next/img/<cc>/.

Usage: python scripts/next/photos.py <de|cn|us|es|it|ru|uk|fr> [--part i/n]
       python scripts/next/photos.py --encode|--verify [--workers n] < list.json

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

--encode and --verify serve export-site.js (JSON on stdin and stdout). --encode takes
[[original, width, quality], ...], makes each WebP from its original with the same
steps as above, keeps it in a second cache beside the first (keyed by content, width,
quality and encoder settings) and says where it is. --verify takes
[[file, original, width, cache file], ...] and says what is wrong with each file.
"""
import argparse
import hashlib
import io
import json
import os
import subprocess
import sys
import tempfile
import time
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

import PIL
from PIL import Image, ImageCms, ImageOps, features

ROOT = Path(__file__).resolve().parents[2]
IMG = ROOT / "next" / "img"
CACHE = Path(tempfile.gettempdir()) / "germany-guide-photos" / hashlib.sha256(
    str(ROOT).encode("utf-8")).hexdigest()[:12]
EXPORT_CACHE = CACHE.parent / "export"  # keyed by content, so every checkout shares it
QUALITY, METHOD = 75, 6
VERSION = 1  # bump when the encoding steps change
WORKERS = 6
EXPORT_WORKERS = 3

# cc: (data file prefix, global names for data, city life, famous people)
COUNTRIES = {
    cc: (prefix, f"{g}DATA", f"{g}CITY_LIFE", f"{g}FAMOUS_PEOPLE")
    for cc, prefix, g in (
        ("de", "", "GG_"), ("cn", "china-", "GG_CN_"), ("us", "us-", "GG_US_"),
        ("es", "es-", "GG_ES_"), ("it", "it-", "GG_IT_"), ("ru", "ru-", "GG_RU_"),
        ("uk", "uk-", "GG_UK_"), ("fr", "fr-", "GG_FR_"))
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


def upright_size(opened):
    """(width, height) of an opened image once its EXIF orientation is applied."""
    width, height = opened.size
    if opened.getexif().get(0x0112, 1) in (5, 6, 7, 8):
        width, height = height, width
    return width, height


def load(path, largest):
    """(upright sRGB image, maybe decoded at reduced size; upright source size)."""
    with Image.open(path) as opened:
        width, height = upright_size(opened)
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


def height_for(w, width, height):
    return max(1, round(height * w / width))


def encode(im, w, h, quality):
    """WebP bytes of a loaded image at w x h."""
    buf = io.BytesIO()
    resized = im if (w, h) == im.size else im.resize((w, h), Image.LANCZOS)
    resized.save(buf, "WEBP", quality=quality, method=METHOD)
    return buf.getvalue()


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
        h = height_for(w, width, height)
        data = encode(im, w, h, QUALITY)
        if len(data) >= len(raw):
            skipped.append(f"{src} @ {w} ({len(data)} >= {len(raw)} bytes)")
            continue
        name = f"{stem}-{w}.webp"
        write_atomic(out / name, data)
        variants.append({"name": name, "w": w, "h": h, "bytes": len(data), "sha": sha(data)})
    entry = {"key": key, "bytes": len(raw), "variants": variants, "skipped": skipped}
    write_atomic(cache_file, json.dumps(entry).encode("utf-8"))
    return {**entry, "src": src, "encoded": True}


def cached(path, size):
    """The bytes of an export cache file, or None if it is missing, damaged or does not decode."""
    try:
        data = path.read_bytes()
        if sha(data) != path.with_suffix(".sha256").read_text(encoding="ascii"):
            return None
        with Image.open(io.BytesIO(data)) as im:
            im.load()
            return data if im.format == "WEBP" and im.size == size else None
    except Exception:  # anything unreadable counts as absent
        return None


def export_one(job):
    """Worker: the cache file for one (original, width, quality), made if it is not there."""
    src, w, quality = job
    Image.MAX_IMAGE_PIXELS = None  # local, trusted originals
    path = ROOT / src
    if not path.is_file():
        raise FileNotFoundError(f"original photo is missing: {src}")
    try:
        raw = path.read_bytes()
        with Image.open(io.BytesIO(raw)) as opened:
            width, height = upright_size(opened)
        h = height_for(w, width, height)
        settings = sha(f"{VERSION} {METHOD} {PIL.__version__} {features.version('webp')}".encode())
        target = EXPORT_CACHE / f"{sha(raw)[:32]}-{w}-q{quality}-{settings[:8]}.webp"
        data = cached(target, (w, h))
        made = data is None
        if made:
            data = encode(load(path, w)[0], w, h, quality)
            try:
                write_atomic(target, data)
                write_atomic(target.with_suffix(".sha256"), sha(data).encode("ascii"))
            except PermissionError:  # Windows: another worker or export is reading this very file
                if cached(target, (w, h)) != data:
                    raise
    except Exception as error:
        raise RuntimeError(f"cannot encode {src}: {error}") from None
    return {"file": str(target), "sha": sha(data), "w": w, "h": h, "full": width, "encoded": made}


def verify_one(job):
    """Worker: what is wrong with one photo of the exported copy (None: nothing)."""
    file, src, w, cache_file = job
    Image.MAX_IMAGE_PIXELS = None
    try:
        data = Path(file).read_bytes()
        with Image.open(io.BytesIO(data)) as im:
            im.load()
            got = im.size
        with Image.open(ROOT / src) as original:
            width, height = upright_size(original)
        if got[0] != w:
            return f"{file}: {got[0]} px wide, wanted {w}"
        if abs(got[1] - height * w / width) > 1:
            return f"{file}: {got[0]}x{got[1]} is not the shape of {src} ({width}x{height})"
        if data != Path(cache_file).read_bytes():
            return f"{file}: differs from its cache file {cache_file}"
    except Exception as error:
        return f"{file} (from {src}): {error}"


def below_normal_priority():
    """Pool initializer: the export must not slow down whatever else this computer runs."""
    if os.name != "nt":
        os.nice(5)
        return
    import ctypes
    from ctypes import wintypes
    kernel = ctypes.WinDLL("kernel32", use_last_error=True)
    kernel.GetCurrentProcess.restype = wintypes.HANDLE
    kernel.SetPriorityClass.argtypes = (wintypes.HANDLE, wintypes.DWORD)
    if not kernel.SetPriorityClass(kernel.GetCurrentProcess(), 0x4000):  # BELOW_NORMAL
        raise ctypes.WinError(ctypes.get_last_error())


def serve(worker, workers):
    """--encode / --verify: a JSON list on stdin, the worker's results on stdout in the same order."""
    jobs = [tuple(job) for job in json.load(sys.stdin)]
    EXPORT_CACHE.mkdir(parents=True, exist_ok=True)
    unique = list(dict.fromkeys(jobs))  # two workers must not write one cache file
    start, results = time.monotonic(), []
    with ProcessPoolExecutor(max_workers=workers, initializer=below_normal_priority) as pool:
        try:
            for result in pool.map(worker, unique, chunksize=8):
                results.append(result)
                if len(results) % 500 == 0 or len(results) == len(unique):
                    print(f"photos: {len(results)}/{len(unique)}, {time.monotonic() - start:.0f} s",
                          file=sys.stderr, flush=True)
        except (FileNotFoundError, RuntimeError) as error:
            pool.shutdown(wait=True, cancel_futures=True)
            raise SystemExit(str(error))
    by_job = dict(zip(unique, results))
    json.dump([by_job[job] for job in jobs], sys.stdout)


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
    link = lambda address: address.replace("(", "%28").replace(")", "%29")
    return "| `{}` | [{}]({}) | [{}]({}){} | {} |".format(
        path, cell(title), link(page), cell(licence), link(url or page),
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
    parser.add_argument("cc", nargs="?", choices=COUNTRIES)
    parser.add_argument("--part", metavar="i/n", help="only encode slice i of n")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--encode", action="store_true", help="for export-site.js, see above")
    mode.add_argument("--verify", action="store_true", help="for export-site.js, see above")
    parser.add_argument("--workers", type=int, default=EXPORT_WORKERS,
                        help="worker processes of --encode and --verify")
    args = parser.parse_args()
    if args.encode or args.verify:
        if args.cc or args.part or args.workers < 1:
            parser.error("--encode and --verify take no country and no --part; --workers is at least 1")
        serve(export_one if args.encode else verify_one, args.workers)
        return
    if not args.cc:
        parser.error("name a country")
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
