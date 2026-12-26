#!/usr/bin/env python3
"""Draws France's home map (next/) in the markup of index.html's #spain-map.

  python scripts/next/build-map-fr.py --states <ne_10m_admin_1_states_provinces folder>
      --countries <ne_50m_admin_0_countries folder> [--lakes <ne_10m_lakes folder>]
      --out <svg> --numbers <json>

Nothing is downloaded. --numbers gets the graticule areas and city coordinates for
scripts/next/countries/fr.js. Needs shapely 2 and pyshp.

Lambert conformal conic on a sphere: 44 / 49, origin 46.5 N 3 E for the main map (as the official
Lambert-93), one local cone per inset. The five overseas regions stand in a column on the left.
Phones hide the inset titles: each frame is known there by its capital's name, so every inset is
placed to leave that name room inside the frame. Inset lines are at whole degrees only (a half degree
reads as a decimal point in German): a region is drawn smaller, or off centre, until one of each shows.
"""
import argparse
import json
import math
import sys
from pathlib import Path

import shapefile
import shapely
from shapely.geometry import LineString, MultiPolygon, Point, Polygon, box, shape

# department code -> region (101 departments; the Lyon metropolis is part of 69)
DEPARTMENTS = {
    'FR-ARA': '01 03 07 15 26 38 42 43 63 69 73 74', 'FR-BFC': '21 25 39 58 70 71 89 90',
    'FR-BRE': '22 29 35 56', 'FR-CVL': '18 28 36 37 41 45', 'FR-20R': '2A 2B',
    'FR-GES': '08 10 51 52 54 55 57 67 68 88', 'FR-HDF': '02 59 60 62 80',
    'FR-IDF': '75 77 78 91 92 93 94 95', 'FR-NOR': '14 27 50 61 76',
    'FR-NAQ': '16 17 19 23 24 33 40 47 64 79 86 87', 'FR-OCC': '09 11 12 30 31 32 34 46 48 65 66 81 82',
    'FR-PDL': '44 49 53 72 85', 'FR-PAC': '04 05 06 13 83 84',
    'FR-971': '971', 'FR-972': '972', 'FR-973': '973', 'FR-974': '974', 'FR-976': '976',
}
REGION_OF = {code: region for region, codes in DEPARTMENTS.items() for code in codes.split()}
# other ways an iso_3166_2 code may name a department
ALIASES = {'GP': '971', 'MQ': '972', 'GF': '973', 'RE': '974', 'YT': '976', '69M': '69'}
# the pairs of mainland regions with a common border: a gap between two of them shows here or as a hole
BORDERS = {tuple(sorted('FR-' + r for r in pair.split(':'))) for pair in (
    'HDF:NOR HDF:IDF HDF:GES NOR:IDF NOR:CVL NOR:PDL NOR:BRE IDF:CVL IDF:BFC IDF:GES GES:BFC BRE:PDL PDL:CVL '
    'PDL:NAQ CVL:BFC CVL:ARA CVL:NAQ BFC:ARA NAQ:ARA NAQ:OCC ARA:OCC ARA:PAC OCC:PAC').split()}
LLIVIA = (1.98, 42.46)  # Spanish land inside France: the one hole the dissolved regions may have
# region: (German, English, rows of the name on the map)
REGIONS = {
    'FR-ARA': ('Auvergne-Rhône-Alpes', 'Auvergne-Rhône-Alpes', ['Auvergne-', 'Rhône-Alpes']),
    'FR-BFC': ('Bourgogne-Franche-Comté', 'Bourgogne-Franche-Comté', ['Bourgogne-', 'Franche-Comté']),
    'FR-BRE': ('Bretagne', 'Brittany', ['Bretagne']),
    'FR-CVL': ('Centre-Val de Loire', 'Centre-Val de Loire', ['Centre-', 'Val de Loire']),
    'FR-20R': ('Korsika', 'Corsica', ['Korsika']),
    'FR-GES': ('Grand Est', 'Grand Est', ['Grand Est']),
    'FR-HDF': ('Hauts-de-France', 'Hauts-de-France', ['Hauts-de-France']),
    'FR-IDF': ('Île-de-France', 'Île-de-France', ['Île-de-France']),
    'FR-NOR': ('Normandie', 'Normandy', ['Normandie']),
    'FR-NAQ': ('Nouvelle-Aquitaine', 'Nouvelle-Aquitaine', ['Nouvelle-', 'Aquitaine']),
    'FR-OCC': ('Okzitanien', 'Occitania', ['Okzitanien']),
    'FR-PDL': ('Pays de la Loire', 'Pays de la Loire', ['Pays de', 'la Loire']),
    'FR-PAC': ('Provence-Alpes-Côte d’Azur', 'Provence-Alpes-Côte d’Azur', ['Provence-Alpes-', 'Côte d’Azur']),
    'FR-971': ('Guadeloupe', 'Guadeloupe', None), 'FR-972': ('Martinique', 'Martinique', None),
    'FR-973': ('Französisch-Guayana', 'French Guiana', None), 'FR-974': ('Réunion', 'Réunion', None),
    'FR-976': ('Mayotte', 'Mayotte', None),
}
FILLS = ['#f6d6a8', '#cfe8c9', '#c9daf8', '#f2c9d8', '#e2d4f0', '#d7ebe3']  # site.css colours the built page

# Coordinates: Wikidata P625 of the commune with this INSEE code (P374), query.wikidata.org, read 2026-12-25.
WIKIDATA_READ = '2026-12-25'
# slug: (name on the map, title, region, longitude, latitude, INSEE code, Wikidata item)
CITIES = {
    'paris': ('Paris', 'Paris', 'FR-IDF', 2.352222, 48.856667, '75056', 'Q90'),
    'marseille': ('Marseille', 'Marseille', 'FR-PAC', 5.376389, 43.296667, '13055', 'Q23482'),
    'lyon': ('Lyon', 'Lyon', 'FR-ARA', 4.835, 45.7675, '69123', 'Q456'),
    'toulouse': ('Toulouse', 'Toulouse', 'FR-OCC', 1.443333, 43.604444, '31555', 'Q7880'),
    'nice': ('Nizza', 'Nizza (Nice)', 'FR-PAC', 7.268333, 43.701944, '06088', 'Q33959'),
    'nantes': ('Nantes', 'Nantes', 'FR-PDL', -1.553889, 47.217222, '44109', 'Q12191'),
    'montpellier': ('Montpellier', 'Montpellier', 'FR-OCC', 3.877231, 43.610919, '34172', 'Q6441'),
    'strasbourg': ('Straßburg', 'Straßburg (Strasbourg)', 'FR-GES', 7.752222, 48.573333, '67482', 'Q6602'),
    'bordeaux': ('Bordeaux', 'Bordeaux', 'FR-NAQ', -0.579444, 44.837778, '33063', 'Q1479'),
    'lille': ('Lille', 'Lille', 'FR-HDF', 3.0575, 50.631944, '59350', 'Q648'),
    'rennes': ('Rennes', 'Rennes', 'FR-BRE', -1.680833, 48.114167, '35238', 'Q647'),
    'rouen': ('Rouen', 'Rouen', 'FR-NOR', 1.1025, 49.443056, '76540', 'Q30974'),
    'dijon': ('Dijon', 'Dijon', 'FR-BFC', 5.041944, 47.323056, '21231', 'Q7003'),
    'orleans': ('Orléans', 'Orléans', 'FR-CVL', 1.904167, 47.902222, '45234', 'Q6548'),
    'ajaccio': ('Ajaccio', 'Ajaccio', 'FR-20R', 8.736389, 41.925556, '2A004', 'Q40104'),
    'basse-terre': ('Basse-Terre', 'Basse-Terre', 'FR-971', -61.732778, 15.996944, '97105', 'Q167024'),
    'fort-de-france': ('Fort-de-France', 'Fort-de-France', 'FR-972', -61.066667, 14.6, '97209', 'Q81621'),
    'cayenne': ('Cayenne', 'Cayenne', 'FR-973', -52.335, 4.938611, '97302', 'Q44401'),
    'saint-denis': ('Saint-Denis', 'Saint-Denis (Réunion)', 'FR-974', 55.448056, -20.878889, '97411', 'Q47045'),
    'mamoudzou': ('Mamoudzou', 'Mamoudzou', 'FR-976', 45.231667, -12.781389, '97611', 'Q132676'),
}

# (region, capital, standard parallels, origin latitude, origin longitude); top to bottom
INSETS = [
    ('FR-971', 'basse-terre', (15.9, 16.4), 16.2, -61.4),
    ('FR-972', 'fort-de-france', (14.45, 14.85), 14.65, -61.0),
    ('FR-973', 'cayenne', (3.0, 5.0), 4.0, -53.0),
    ('FR-974', 'saint-denis', (-21.3, -20.95), -21.1, 55.5),
    ('FR-976', 'mamoudzou', (-12.95, -12.7), -12.82, 45.15),
]
# smallest longitude step of an inset (default 1): 61° W runs through Martinique, its number covered the south tip
LON_STEP = {'FR-972': 2}
# names exactly as js/world-geojson.js has them (check.js tests each against that outline)
NEIGHBOURS = [('GBR', 'Vereinigtes Königreich', -0.9, 51.35), ('BEL', 'Belgien', 4.6, 50.55),
              ('LUX', 'Luxemburg', 6.1, 49.8), ('DEU', 'Deutschland', 8.3, 49.5), ('CHE', 'Schweiz', 8.0, 46.85),
              ('ITA', 'Italien', 8.1, 44.9), ('ESP', 'Spanien', -0.8, 42.1)]
SEAS = [(['Atlantik'], -3.7, 46.2), (['Golf von', 'Biskaya'], -3.2, 44.8), (['Ärmelkanal'], -1.7, 50.05),
        (['Mittelmeer'], 5.35, 42.45), (['Nordsee'], 2.6, 51.5)]

HEIGHT = 720
COLUMN = 290                        # width of the inset column (Fort-de-France at phone size needs it)
FRAME_X, FRAME_Y, FRAME_GAP = 6, 8, 8
FRAME_W, FRAME_H = COLUMN - 12, 134
TITLE_BAND = 28
TOP, BOTTOM, LEFT, RIGHT = 42, 22, 14, 56   # room round the mainland, for neighbour names
WIDTHS = json.loads((Path(__file__).parent / 'lib' / 'label-widths.json').read_text(encoding='utf-8'))


def stop(message):
    sys.exit('build-map-fr: ' + message)


class Lambert:
    def __init__(self, par1, par2, lat0, lon0, scale=1.0, tx=0.0, ty=0.0):
        self.par1, self.par2, self.lat0, self.lon0 = par1, par2, lat0, lon0
        self.scale, self.tx, self.ty = scale, tx, ty
        t = lambda lat: math.tan(math.pi / 4 + math.radians(lat) / 2)
        c = lambda lat: math.cos(math.radians(lat))
        self.n = math.log(c(par1) / c(par2)) / math.log(t(par2) / t(par1))
        self.f = c(par1) * t(par1) ** self.n / self.n
        self.rho = lambda lat: self.f / t(lat) ** self.n
        self.rho0 = self.rho(lat0)

    def __call__(self, lon, lat):
        theta, r = self.n * math.radians(lon - self.lon0), self.rho(lat)
        return (self.tx + self.scale * r * math.sin(theta), self.ty - self.scale * (self.rho0 - r * math.cos(theta)))

    def inverse(self, x, y):
        sign = 1 if self.n > 0 else -1
        a, b = (x - self.tx) / self.scale, self.rho0 - (self.ty - y) / self.scale
        r = sign * math.hypot(a, b)
        lat = 2 * math.atan((self.f / r) ** (1 / self.n)) - math.pi / 2
        return (self.lon0 + math.degrees(math.atan2(sign * a, sign * b) / self.n), math.degrees(lat))

    def project(self, geom):
        return shapely.transform(geom, lambda pts: [self(lon, lat) for lon, lat in pts])

    def window(self, x0, y0, x1, y1):
        """[lon min, lon max], [lat min, lat max] that cover the box, a little wider."""
        pts = [self.inverse(x0 + (x1 - x0) * i / 20, y0 + (y1 - y0) * j / 20) for i in range(21) for j in range(21)]
        pad = 0.06 * max(max(p[k] for p in pts) - min(p[k] for p in pts) for k in (0, 1))
        return [[round(min(p[k] for p in pts) - pad, 2), round(max(p[k] for p in pts) + pad, 2)] for k in (0, 1)]


# ---------- input ----------
def read(folder, needed):
    """[(properties with lower-case keys, geometry)] of the one shapefile in a folder."""
    files = sorted(Path(folder).glob('*.shp'))
    if len(files) != 1:
        stop(f'{folder}: expected exactly one .shp, found {len(files)}')
    with shapefile.Reader(str(files[0]), encoding='utf-8') as reader:
        names = [f[0] for f in reader.fields[1:]]
        lower = [n.lower() for n in names]
        missing = [n for n in needed if n not in lower]
        if missing:
            stop(f'{files[0].name}: no field {", ".join(missing)}; it has: {", ".join(names)}')
        print(f'{files[0].name}: fields used {", ".join(names[lower.index(n)] for n in needed) or "(none)"}')
        out = []
        for row in reader.iterShapeRecords():
            if not row.shape.points:
                continue
            props = dict(zip(lower, row.record))
            geom = shapely.make_valid(shape(row.shape.__geo_interface__))
            out.append((props, polygons(geom)))
    return out


def polygons(geom):
    """The polygon parts of any geometry, as one MultiPolygon."""
    parts = []
    for part in shapely.get_parts(geom):
        if part.geom_type == 'Polygon' and not part.is_empty:
            parts.append(part)
        elif part.geom_type in ('MultiPolygon', 'GeometryCollection'):
            parts.extend(polygons(part).geoms)
    return MultiPolygon(parts)


def department(props):
    iso = str(props['iso_3166_2']).strip()
    code = iso[3:] if iso.startswith('FR-') else ''
    return ALIASES.get(code, code)


def regions_of(path):
    needed = ['adm0_a3', 'iso_3166_2', 'name', 'region', 'code_local']
    parts, seen, unknown, forms, skipped = {}, {}, [], set(), []
    for props, geom in read(path, needed):
        if props['adm0_a3'] != 'FRA' and not str(props['iso_3166_2']).startswith('FR-'):
            continue
        code = department(props)
        if code not in REGION_OF:
            # ISO 3166-2:FR also codes overseas lands that are no region (FR-NC, FR-PF ...)
            if props['adm0_a3'] != 'FRA':
                skipped.append(f"{props['adm0_a3']} {props['iso_3166_2']}")
                continue
            unknown.append(' | '.join(f'{k}={props[k]!r}' for k in needed))
            continue
        raw = str(props['iso_3166_2']).strip()[3:]
        if raw != code:
            forms.add(f'FR-{raw} -> {code}')
        seen.setdefault(code, []).append(str(props['name']))
        # 7 decimals (1 cm): the same border point written twice stays one point
        parts.setdefault(REGION_OF[code], []).append(shapely.transform(geom, lambda pts: pts.round(7)))
    if unknown:
        stop('French features with no region (adm0_a3 FRA or iso_3166_2 FR-..):\n  ' + '\n  '.join(unknown))
    if skipped:
        print('skipped (not adm0_a3 FRA, no department): ' + ', '.join(skipped))
    missing = sorted(set(REGION_OF) - set(seen))
    if missing:
        stop(f'{len(missing)} of 101 departments missing: {" ".join(missing)} (matched by iso_3166_2 "FR-<code>", '
             f'adm0_a3 FRA)')
    empty = sorted(set(DEPARTMENTS) - set(parts))
    if empty:
        stop('empty region: ' + ' '.join(empty))
    print(f'departments: {len(seen)} of 101, by iso_3166_2 FR-01..FR-95, FR-2A, FR-2B, FR-971..FR-976'
          + (f'; other forms: {", ".join(sorted(forms))}' if forms else ''))
    regions = {rid: polygons(shapely.union_all(parts[rid])) for rid in DEPARTMENTS}
    check_borders(regions)
    return regions


def check_borders(regions):
    """Neighbouring regions must have the same vertices on their common border, and not overlap."""
    points = {rid: set(map(tuple, shapely.get_coordinates(g))) for rid, g in regions.items()}
    ids, pairs = list(regions), set()
    for i, a in enumerate(ids):
        for b in ids[i + 1:]:
            if not regions[a].dwithin(regions[b], 1e-6):
                continue
            pairs.add(tuple(sorted((a, b))))
            over = regions[a].intersection(regions[b]).area
            if over > 1e-5:
                stop(f'{a} and {b} overlap ({over:.6f} square degrees)')
            for one, two in ((a, b), (b, a)):
                own = list(points[one])
                near = shapely.distance(shapely.points(own), regions[two].boundary) < 1e-6
                loose = [p for p, on in zip(own, near) if on and p not in points[two]]
                if loose:
                    stop(f'border {one} / {two}: {len(loose)} point(s) of {one} are not points of {two}, '
                         f'first {tuple(map(float, loose[0]))}')
    if pairs != BORDERS:
        names = lambda found: ', '.join(' / '.join(p) for p in sorted(found)) or 'none'
        stop(f'neighbouring regions differ from the table: not touching {names(BORDERS - pairs)}; '
             f'touching but not listed {names(pairs - BORDERS)}')
    whole = polygons(shapely.union_all(list(regions.values())))
    for hole in (Polygon(r) for p in whole.geoms for r in p.interiors):
        if not hole.dwithin(Point(LLIVIA), 0.05):
            x, y = hole.representative_point().coords[0]
            stop(f'hole in the dissolved land at {x:.4f}, {y:.4f} ({hole.area:.8f} sq. deg.): a gap between departments?')
    print(f'borders: the {len(pairs)} expected pairs of regions touch and share identical points; no gap')


def check_cities(regions):
    for slug, (_, _, region, lon, lat, *_) in CITIES.items():
        here = Point(lon, lat)
        line = shapely.shortest_line(here, regions[region])
        (ax, ay), (bx, by) = line.coords
        km = 111.2 * math.hypot((bx - ax) * math.cos(math.radians(lat)), by - ay)
        if km > 5:
            stop(f'{slug} at {lon}, {lat} is {km:.0f} km outside its region {region}')


# ---------- layout ----------
def main_map(regions):
    mainland = [rid for rid, (_, _, rows) in REGIONS.items() if rows]
    lcc = Lambert(44, 49, 46.5, 3)
    x0, y0, x1, y1 = lcc.project(shapely.union_all([regions[r] for r in mainland])).bounds
    scale = (HEIGHT - TOP - BOTTOM) / (y1 - y0)
    width = round(COLUMN + LEFT + (x1 - x0) * scale + RIGHT)
    if width <= HEIGHT * 1.05:
        stop(f'viewBox {width} x {HEIGHT} is not wide')
    return Lambert(44, 49, 46.5, 3, scale, COLUMN + LEFT - x0 * scale, TOP - y0 * scale), width


def phone_name_width(name, view_width):
    """The city name's box at the 343 px map, as lib/labels.js measures it."""
    font = round(max(11.5 * view_width / 343, 11) * 10) / 10
    return sum(WIDTHS['600'].get(c, 70) for c in name) / 100 * font * 1.05 + 0.2 * font


def inset(index, spec, regions, view_width):
    region, capital, parallels, lat0, lon0 = spec
    unit = Lambert(*parallels, lat0, lon0)
    x0, y0, x1, y1 = unit.project(regions[region]).bounds
    top = FRAME_Y + index * (FRAME_H + FRAME_GAP)
    frame = (FRAME_X, top, FRAME_X + FRAME_W, top + FRAME_H)
    room = (frame[0] + 10, top + TITLE_BAND + 2, frame[2] - 10, frame[3] - 6)
    name, _, _, lon, lat, *_ = CITIES[capital]
    mid = (frame[0] + frame[2]) / 2
    # the name stands above or below the dot, centred: the dot may be this far from the middle
    slack = (FRAME_W - 2 - phone_name_width(name, view_width)) / 2 - 1
    if slack < 0:
        stop(f'{name} is wider than its inset frame at phone size')
    scale = min((room[2] - room[0]) / (x1 - x0), (room[3] - room[1]) / (y1 - y0))
    inner = (frame[0] + 4, top + TITLE_BAND, frame[2] - 4, frame[3] - 3)
    bbox = [frame[0] + 1, top + TITLE_BAND, frame[2] - 1, frame[3] - 1]
    # the graticule numbers' font at the middle size, as lib/graticule.js has it
    font = max(11.5 * view_width / 568, 11)
    for _ in range(40):
        tx = (room[0] + room[2]) / 2 - (x0 + x1) / 2 * scale
        ty = (room[1] + room[3]) / 2 - (y0 + y1) / 2 * scale
        dx, dy = unit(lon, lat)
        dx, dy = tx + scale * dx, ty + scale * dy
        # how far the region may move: it stays in the frame, and the dot leaves its name room
        # (low enough that a name above the dot stays under the title)
        move_x = overlap((inner[0] - tx - scale * x0, inner[2] - tx - scale * x1), (mid - slack - dx, mid + slack - dx))
        move_y = overlap((inner[1] - ty - scale * y0, inner[3] - ty - scale * y1), (top + 60 - dy, frame[3] - 14 - dy))
        if move_x and move_y:
            # the smallest move that also brings a whole degree well inside, one axis at a time
            here = Lambert(*parallels, lat0, lon0, scale, tx, ty)
            sx = move_for_line(here, bbox, 0, move_x, font, LON_STEP.get(region, 1))
            sy = move_for_line(here, bbox, 1, move_y, font)
            if sx is not None and sy is not None:
                lcc = Lambert(*parallels, lat0, lon0, scale, tx + sx, ty + sy)
                steps = step_for(lcc, bbox, 0, font, LON_STEP.get(region, 1)), step_for(lcc, bbox, 1, font)
                if all(steps):
                    break
        scale *= 0.96
    else:
        stop(f'{region}: no scale fits its inset frame with a whole-degree latitude and longitude line inside')
    dot = lcc(lon, lat)
    edge = min(dot[0] - frame[0], frame[2] - dot[0], dot[1] - frame[1], frame[3] - dot[1])
    if edge < 11:
        stop(f'the dot of {capital} is {edge:.1f} units from its frame, want 11')
    return {'region': region, 'frame': frame, 'bbox': bbox, 'lcc': lcc, 'steps': steps}


def overlap(a, b):
    """The common part of two intervals, or None."""
    lo, hi = max(a[0], b[0]), min(a[1], b[1])
    return (lo, hi) if lo <= hi else None


def room_for_lines(lcc, bbox, axis, step, font):
    """For each line of this step near the inset: the moves (from, to) along x (axis 0, meridians) or y
    (parallels) that leave it 10 units inside the frame, with room there for its number."""
    window = lcc.window(*bbox)
    (lo, hi), (a, b) = window[axis], window[1 - axis]
    for k in range(math.ceil(lo / step), math.floor(hi / step) + 1):
        v = k * step
        samples = (a + (b - a) * i / 200 for i in range(201))
        line = [lcc(v, t) if axis == 0 else lcc(t, v) for t in samples]
        across = [p[axis] for p in line if bbox[1 - axis] <= p[1 - axis] <= bbox[3 - axis]]
        if not across:
            continue
        # a meridian's number is centred on it (5 characters), a parallel's stands above it
        before = max(10, (5 * 0.58 / 2 if axis == 0 else 1.15) * font + 1)
        after = before if axis == 0 else 10
        yield bbox[axis] + before - min(across), bbox[axis + 2] - after - max(across)


def move_for_line(lcc, bbox, axis, allowed, font, least=1):
    """The smallest allowed move that brings a whole-degree line well inside, or None."""
    moves = [min(max(0, m[0]), m[1]) for m in (overlap(allowed, r) for r in room_for_lines(lcc, bbox, axis, least, font)) if m]
    return min(moves, key=abs, default=None)


def step_for(lcc, bbox, axis, font, least=1):
    """The widest whole-degree step that draws a line well inside the inset, or None."""
    for step in (s for s in (5, 2, 1) if s >= least):
        if any(lo <= 0.5 and hi >= -0.5 for lo, hi in room_for_lines(lcc, bbox, axis, step, font)):
            return step
    return None


# ---------- markup ----------
def path_data(geom):
    out = []
    for part in polygons(geom).geoms:
        for ring in [part.exterior, *part.interiors]:
            points = []
            for x, y in ring.coords:
                p = f'{x:.1f},{y:.1f}'
                if not points or points[-1] != p:
                    points.append(p)
            if len(points) > 1 and points[0] == points[-1]:
                points.pop()
            if len(set(points)) >= 3:
                out.append('M' + ' L'.join(points) + ' Z')
    return ' '.join(out)


def esc(text):
    return text.replace('&', '&amp;').replace('<', '&lt;').replace('"', '&quot;')


def state_path(rid, lcc, regions):
    de, en, _ = REGIONS[rid]
    d = path_data(lcc.project(regions[rid]))
    if not d:
        stop(f'{rid} has no outline on the map')
    return (f'<path id="state-{rid}" class="state" data-state="{rid}" tabindex="0" role="button" '
            f'aria-label="{esc(de)} ({esc(en)})" d="{d}" fill="{FILLS[list(REGIONS).index(rid) % len(FILLS)]}" '
            f'stroke="#5a6a7a" stroke-width="1.1"/>')


def land_path(d):
    return f'<path d="{d}" fill="#ebe7df" stroke="#cfc8ba" stroke-width="0.8"/>'


def text(cls, x, y, content, extra=''):
    return f'<text class="{cls}"{extra} x="{x:.1f}" y="{y:.1f}" text-anchor="middle">{content}</text>'


def rows(lines, x):
    return ''.join(f'<tspan x="{x:.1f}" dy="{14 if i else 0}">{esc(line)}</tspan>' for i, line in enumerate(lines))


def clipped(countries, lcc, lonlat, view):
    """Projected path data of each country (not France) inside `view`."""
    for props, geom in countries:
        if props['adm0_a3'] == 'FRA':
            continue
        near = geom.intersection(lonlat)
        if near.is_empty:
            continue
        d = path_data(polygons(lcc.project(polygons(near)).intersection(view)))
        if d:
            yield d


def draw(regions, countries, lakes, main, width, insets):
    view = box(-20, -20, width + 20, HEIGHT + 20)
    lon, lat = main.window(-20, -20, width + 20, HEIGHT + 20)
    window = box(lon[0], lat[0], lon[1], lat[1])
    out = [f'<svg id="france-map" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} {HEIGHT}" role="group" '
           'aria-label="Interactive map of France with 18 regions" font-family="inherit" hidden>',
           '  <defs><filter id="soft-shadow-fr" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" '
           'dy="1.5" stdDeviation="2.2" flood-color="#3b4a5a" flood-opacity="0.25"/></filter></defs>',
           f'  <rect class="sea" x="-50" y="-50" width="{width + 100}" height="{HEIGHT + 100}" fill="#d4e7f2"/>',
           '  <g class="neighbors" aria-hidden="true">']
    out += ['    ' + land_path(d) for d in clipped(countries, main, window, view)]
    for _, name, x, y in NEIGHBOURS:
        out.append('    ' + text('neighbor-label', *main(x, y), esc(name)))
    for names, x, y in SEAS:
        px, py = main(x, y)
        out.append('    ' + text('sea-label', px, py, rows(names, px)))
    out += ['  </g>', '  <g class="states" filter="url(#soft-shadow-fr)">']
    mainland = [rid for rid, (_, _, label) in REGIONS.items() if label]
    out += ['    ' + state_path(rid, main, regions) for rid in mainland]
    out.append('  </g>')
    if lakes:
        big = shapely.union_all([g for _, g in lakes if g.area >= 0.01 and g.intersects(window)])
        d = path_data(polygons(main.project(polygons(big.intersection(window))).intersection(view)))
        if d:
            out += ['  <g class="lakes" aria-hidden="true">',
                    f'    <path d="{d}" fill="#d4e7f2" stroke="#9fc0d8" stroke-width="0.6"/>', '  </g>']
    for one in insets:
        rid, (x0, y0, x1, y1), lcc = one['region'], one['frame'], one['lcc']
        round_frame = box(x0 + 9, y0 + 9, x1 - 9, y1 - 9).buffer(8)  # inside the frame's corners
        ilon, ilat = lcc.window(x0, y0, x1, y1)
        out += [f'  <g class="inset inset-{rid[3:]}">',
                f'    <rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" rx="8" fill="#eef5fa" '
                'stroke="#9aa8b5" stroke-width="1.2"/>']
        out += ['    ' + land_path(d) for d in clipped(countries, lcc, box(ilon[0], ilat[0], ilon[1], ilat[1]), round_frame)]
        out += ['    ' + text('inset-label', (x0 + x1) / 2, y0 + 21, esc(REGIONS[rid][0])),
                '    ' + state_path(rid, lcc, regions), '  </g>']
    out.append('  <g class="state-labels" aria-hidden="true">')
    for rid in mainland:
        largest = max(main.project(regions[rid]).geoms, key=lambda p: p.area)
        x, y = shapely.maximum_inscribed_circle(largest).coords[0]
        y -= 7 * (len(REGIONS[rid][2]) - 1) - 4
        out.append(f'    <text class="state-label" data-state="{rid}" x="{x:.1f}" y="{y:.1f}" text-anchor="middle" '
                   'font-size="11">' + ''.join(f'<tspan x="{x:.1f}" dy="{11 if i else 0}">{esc(r)}</tspan>'
                                              for i, r in enumerate(REGIONS[rid][2])) + '</text>')
    out += ['  </g>', '  <g class="cities">']
    lccs = {one['region']: one['lcc'] for one in insets}
    for slug, (name, title, region, clon, clat, *_) in CITIES.items():
        x, y = lccs.get(region, main)(clon, clat)
        out += [f'    <g id="city-{slug}" class="city" data-city="{slug}" data-state="{region}" tabindex="0" '
                f'role="button" aria-label="{esc(title)} – city">',
                f'      <title>{esc(title)}</title>',
                f'      <circle class="city-hit" cx="{x:.1f}" cy="{y:.1f}" r="11" fill="transparent"/>',
                f'      <circle class="city-dot" cx="{x:.1f}" cy="{y:.1f}" r="4.0"/>',
                '      ' + text('city-label', x, y - 12, esc(name)),
                '    </g>']
    out += ['  </g>', '</svg>']
    return '\n'.join(out) + '\n'


# ---------- the numbers for countries/fr.js ----------
def numbers(main, width, insets):
    def area(lcc, bbox, window, steps=None):
        lon, lat = window
        out = {'bbox': [round(v, 1) for v in bbox], 'lon': lon, 'lat': lat,
               'lambert': [lcc.par1, lcc.par2, lcc.lat0, lcc.lon0, round(lcc.scale, 4), round(lcc.tx, 4), round(lcc.ty, 4)]}
        if steps:
            out['lonStep'], out['latStep'] = steps
        return out

    bbox = [COLUMN, 0, width, HEIGHT]
    areas = [area(main, bbox, main.window(*bbox))]
    areas += [area(i['lcc'], i['bbox'], i['lcc'].window(*i['bbox']), i['steps']) for i in insets]
    graticule = {'lonStep': 2, 'latStep': 2, 'areas': areas}
    return {
        'viewBox': [0, 0, width, HEIGHT], 'graticule': graticule,
        'cityLonLat': {slug: [c[3], c[4]] for slug, c in CITIES.items()},
        'cityLonLatSource': {'what': 'Wikidata P625 of the commune with this INSEE code (P374)', 'read': WIKIDATA_READ,
                             'items': {slug: [c[5], c[6]] for slug, c in CITIES.items()}},
        'configJs': config_js(graticule),
    }


def config_js(graticule):
    """The code to paste into countries/fr.js."""
    areas = []
    for a in graticule['areas']:
        steps = f"lonStep: {a['lonStep']:g}, latStep: {a['latStep']:g}, " if 'lonStep' in a else ''
        areas.append(f"      {{ bbox: {a['bbox']}, lon: {a['lon']}, lat: {a['lat']}, {steps}"
                     f"project: lambert({', '.join(str(v) for v in a['lambert'])}) }}")
    cities = ',\n'.join(f"    '{slug}': [{c[3]}, {c[4]}]" for slug, c in CITIES.items())
    return f'''// Projections of the map (scripts/next/build-map-fr.py writes these numbers): Lambert conformal
// conic on a sphere, one for the main map and one for each of the five overseas insets.
const R = Math.PI / 180;
function lambert(par1, par2, lat0, lon0, scale, tx, ty) {{
  const t = lat => Math.tan(Math.PI / 4 + lat * R / 2);
  const n = Math.log(Math.cos(par1 * R) / Math.cos(par2 * R)) / Math.log(t(par2) / t(par1));
  const F = Math.cos(par1 * R) * t(par1) ** n / n;
  const rho = lat => F / t(lat) ** n;
  return (lon, lat) => {{
    const theta = n * (lon - lon0) * R, r = rho(lat);
    return [tx + scale * r * Math.sin(theta), ty - scale * (rho(lat0) - r * Math.cos(theta))];
  }};
}}

  graticule: {{
    lonStep: {graticule['lonStep']}, latStep: {graticule['latStep']},
    areas: [
''' + ',\n'.join(areas) + f'''
    ]
  }},
  // [longitude, latitude]: Wikidata P625 of each commune, read {WIKIDATA_READ}
  cityLonLat: {{
{cities}
  }},
'''


def main():
    parser = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    parser.add_argument('--states', required=True)
    parser.add_argument('--countries', required=True)
    parser.add_argument('--lakes')
    parser.add_argument('--out', required=True)
    parser.add_argument('--numbers', required=True)
    args = parser.parse_args()

    regions = regions_of(args.states)
    check_cities(regions)
    countries = read(args.countries, ['adm0_a3'])
    absent = [code for code, *_ in NEIGHBOURS if code not in {p['adm0_a3'] for p, _ in countries}]
    if absent:
        stop('countries file has no feature with ADM0_A3 ' + ' '.join(absent))
    lakes = read(args.lakes, []) if args.lakes else []

    projection, width = main_map(regions)
    insets = [inset(i, spec, regions, width) for i, spec in enumerate(INSETS)]
    svg = draw(regions, countries, lakes, projection, width, insets)
    for path, content in ((args.out, svg), (args.numbers, json.dumps(numbers(projection, width, insets), indent=1, ensure_ascii=False) + '\n')):
        Path(path).parent.mkdir(parents=True, exist_ok=True)
        Path(path).write_text(content, encoding='utf-8', newline='\n')
    print(f'{args.out}: viewBox 0 0 {width} {HEIGHT}, {len(svg.encode()) // 1024} KiB')


if __name__ == '__main__':
    main()
