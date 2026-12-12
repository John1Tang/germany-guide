/* Offline 3D world globe (orthographic canvas). Data: window.GG_WORLD_GEOJSON */
(function () {
  'use strict';

  var HIGHLIGHT = {
    DEU: { country: 'de', de: 'Deutschland', en: 'Germany', color: '#a8734c' },
    CHN: { country: 'cn', de: 'China', en: 'China', color: '#a05f5f' },
    USA: { country: 'us', de: 'USA', en: 'United States', color: '#5b82a6' },
    ESP: { country: 'es', de: 'Spanien', en: 'Spain', color: '#b8974a' },
    ITA: { country: 'it', de: 'Italien', en: 'Italy', color: '#4a8576' },
    RUS: { country: 'ru', de: 'Russland', en: 'Russia', color: '#756890' },
    GBR: { country: 'uk', de: 'Vereinigtes Königreich', en: 'United Kingdom', color: '#6b7f9c' }
  };

  /* Visual theme: cream surround + calm ocean, matches site --bg */
  var THEME = {
    surround: '#f3eee4',
    atmosphere0: 'rgba(160, 196, 214, 0.28)',
    atmosphere1: 'rgba(243, 238, 228, 0)',
    ocean0: '#b9d6e6',
    ocean1: '#6fa3bc',
    ocean2: '#3f738f',
    oceanHole: '#6fa3bc',
    rim: 'rgba(45, 70, 90, 0.28)',
    landStroke: 'rgba(90, 78, 62, 0.45)',
    hiStroke: 'rgba(40, 32, 24, 0.42)',
    hiStrokeHover: 'rgba(25, 18, 12, 0.72)',
    grat: 'rgba(255, 255, 255, 0.32)',
    shade0: 'rgba(30, 55, 75, 0)',
    shade1: 'rgba(30, 55, 75, 0.04)',
    shade2: 'rgba(20, 40, 55, 0.14)'
  };

  var DEG = Math.PI / 180;
  var RAD = 180 / Math.PI;
  var EPS = 1e-10;
  var EPS2 = 1e-12;
  var ZOOM_MIN = 0.85;
  var ZOOM_MAX = 3.2;
  var ZOOM_STEP = 1.18;

  function lonLatToXyz(lon, lat) {
    var lam = lon * DEG;
    var phi = lat * DEG;
    var cosPhi = Math.cos(phi);
    return {
      x: cosPhi * Math.sin(lam),
      y: Math.sin(phi),
      z: cosPhi * Math.cos(lam)
    };
  }

  function cartD3(lon, lat) {
    var lam = lon * DEG;
    var phi = lat * DEG;
    var cosPhi = Math.cos(phi);
    return [cosPhi * Math.cos(lam), cosPhi * Math.sin(lam), Math.sin(phi)];
  }

  function rotateX(p, ang) {
    var c = Math.cos(ang), s = Math.sin(ang);
    return { x: p.x, y: c * p.y - s * p.z, z: s * p.y + c * p.z };
  }

  function rotatePoint(lon, lat, rotLon, rotLat) {
    var p = lonLatToXyz(lon - rotLon, lat);
    return rotateX(p, rotLat * DEG);
  }

  function unrotatePoint(p, rotLon, rotLat) {
    var c = Math.cos(-rotLat * DEG), s = Math.sin(-rotLat * DEG);
    var y2 = c * p.y - s * p.z;
    var z2 = s * p.y + c * p.z;
    return {
      lon: Math.atan2(p.x, z2) * RAD + rotLon,
      lat: Math.asin(Math.max(-1, Math.min(1, y2))) * RAD
    };
  }

  function project(lon, lat, rotLon, rotLat, cx, cy, R) {
    var p = rotatePoint(lon, lat, rotLon, rotLat);
    if (p.z < 0) return null;
    return { x: cx + R * p.x, y: cy - R * p.y, z: p.z };
  }

  function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  function vCross(a, b) {
    return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  }
  function vNorm(a) {
    var l = Math.sqrt(vDot(a, a));
    return l < 1e-15 ? [0, 0, 0] : [a[0] / l, a[1] / l, a[2] / l];
  }

  function longitudeRad(l) {
    if (Math.abs(l) <= Math.PI) return l;
    return Math.sign(l) * ((Math.abs(l) + Math.PI) % (2 * Math.PI) - Math.PI);
  }

  /** Spherical point-in-polygon (d3-geo polygonContains), lon/lat in degrees. */
  function polygonContains(rings, lon, lat) {
    var lambda = longitudeRad(lon * DEG);
    var phi = lat * DEG;
    var sinPhi = Math.sin(phi);
    var normal = [Math.sin(lambda), -Math.cos(lambda), 0];
    var angle = 0;
    var winding = 0;
    var sum = 0;
    if (sinPhi === 1) phi = Math.PI / 2 + EPS;
    else if (sinPhi === -1) phi = -Math.PI / 2 - EPS;

    for (var i = 0; i < rings.length; i++) {
      var ring = rings[i];
      if (!ring || ring.length < 3) continue;
      var pts = ring;
      if (pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) {
        pts = pts.slice(0, -1);
      }
      var m = pts.length;
      if (!m) continue;
      var point0 = pts[m - 1];
      var lambda0 = longitudeRad(point0[0] * DEG);
      var phi0 = point0[1] * DEG / 2 + Math.PI / 4;
      var sinPhi0 = Math.sin(phi0);
      var cosPhi0 = Math.cos(phi0);
      for (var j = 0; j < m; j++) {
        var point1 = pts[j];
        var lambda1 = longitudeRad(point1[0] * DEG);
        var phi1 = point1[1] * DEG / 2 + Math.PI / 4;
        var sinPhi1 = Math.sin(phi1);
        var cosPhi1 = Math.cos(phi1);
        var delta = lambda1 - lambda0;
        var sgn = delta >= 0 ? 1 : -1;
        var absDelta = sgn * delta;
        var antimeridian = absDelta > Math.PI;
        var k = sinPhi0 * sinPhi1;
        sum += Math.atan2(k * sgn * Math.sin(absDelta), cosPhi0 * cosPhi1 + k * Math.cos(absDelta));
        angle += antimeridian ? delta + sgn * 2 * Math.PI : delta;
        if ((antimeridian ? 1 : 0) ^ (lambda0 >= lambda ? 1 : 0) ^ (lambda1 >= lambda ? 1 : 0)) {
          var arc = vNorm(vCross(cartD3(point0[0], point0[1]), cartD3(point1[0], point1[1])));
          var intersection = vCross(normal, arc);
          if (vDot(intersection, intersection) > 0) {
            intersection = vNorm(intersection);
            var phiArc = (((antimeridian ? 1 : 0) ^ (delta >= 0 ? 1 : 0)) ? -1 : 1) * Math.asin(Math.max(-1, Math.min(1, intersection[2])));
            if (phi > phiArc || (phi === phiArc && (arc[0] || arc[1]))) {
              winding += ((antimeridian ? 1 : 0) ^ (delta >= 0 ? 1 : 0)) ? 1 : -1;
            }
          }
        }
        lambda0 = lambda1;
        sinPhi0 = sinPhi1;
        cosPhi0 = cosPhi1;
        point0 = point1;
      }
    }
    return (angle < -EPS || (angle < EPS && sum < -EPS2)) !== !!(winding & 1);
  }

  function horizonIntersect(aLonLat, bLonLat, rotLon, rotLat) {
    var A = rotatePoint(aLonLat[0], aLonLat[1], rotLon, rotLat);
    var B = rotatePoint(bLonLat[0], bLonLat[1], rotLon, rotLat);
    var t = A.z / (A.z - B.z);
    var P = { x: A.x + t * (B.x - A.x), y: A.y + t * (B.y - A.y), z: 0 };
    var len = Math.sqrt(P.x * P.x + P.y * P.y) || 1;
    return { x: P.x / len, y: P.y / len, z: 0 };
  }

  function pathArea(seg) {
    var a = 0;
    for (var i = 0; i < seg.length; i++) {
      var p = seg[i];
      var q = seg[(i + 1) % seg.length];
      a += p.x * q.y - q.x * p.y;
    }
    return a / 2;
  }

  function horizonArcPoints(from, to, direction) {
    var ang0 = Math.atan2(from.y, from.x);
    var ang1 = Math.atan2(to.y, to.x);
    var d = ang1 - ang0;
    if (direction > 0) { if (d <= 0) d += 2 * Math.PI; }
    else { if (d >= 0) d -= 2 * Math.PI; }
    var steps = Math.max(6, Math.round(64 * Math.abs(d) / (2 * Math.PI)));
    var out = [];
    for (var s = 1; s < steps; s++) {
      var ang = ang0 + d * (s / steps);
      out.push({ x: Math.cos(ang), y: Math.sin(ang), z: 0 });
    }
    return { pts: out, midAng: ang0 + d * 0.5, span: Math.abs(d), direction: direction };
  }

  /** Pick horizon close direction: PIP hits first, else arc mid nearer segment centroid. */
  function chooseHorizonArc(seg, from, to, allRings, rotLon, rotLat) {
    var ang0 = Math.atan2(from.y, from.x);
    var ang1 = Math.atan2(to.y, to.x);
    var dCcw = (ang1 - ang0 + 2 * Math.PI) % (2 * Math.PI);
    var dCw = (ang0 - ang1 + 2 * Math.PI) % (2 * Math.PI);
    var shortDir = dCcw <= dCw ? 1 : -1;
    var sx = 0, sy = 0, k;
    for (k = 0; k < seg.length; k++) { sx += seg[k].x; sy += seg[k].y; }
    sx /= seg.length; sy /= seg.length;

    function score(dir) {
      var arc = horizonArcPoints(from, to, dir);
      var hits = 0;
      var dd = ang1 - ang0;
      if (dir > 0) { if (dd <= 0) dd += 2 * Math.PI; }
      else { if (dd >= 0) dd -= 2 * Math.PI; }
      var samples = [0.2, 0.5, 0.8];
      for (var si = 0; si < samples.length; si++) {
        var ang = ang0 + dd * samples[si];
        var rr = 0.96;
        var M = { x: Math.cos(ang) * rr, y: Math.sin(ang) * rr, z: Math.sqrt(Math.max(0, 1 - rr * rr)) };
        var g = unrotatePoint(M, rotLon, rotLat);
        if (polygonContains(allRings, g.lon, g.lat)) hits++;
      }
      var mx = Math.cos(arc.midAng), my = Math.sin(arc.midAng);
      var dist = Math.hypot(mx - sx, my - sy);
      return { arc: arc, hits: hits, dist: dist, span: arc.span };
    }

    var scS = score(shortDir);
    var scL = score(-shortDir);
    var centerLL = unrotatePoint({ x: 0, y: 0, z: 1 }, rotLon, rotLat);
    var centerIn = polygonContains(allRings, centerLL.lon, centerLL.lat);

    if (scS.hits !== scL.hits) return (scS.hits > scL.hits ? scS : scL).arc.pts;
    if (centerIn) return (scS.span >= scL.span ? scS : scL).arc.pts;
    return (scS.dist <= scL.dist ? scS : scL).arc.pts;
  }

  /**
   * Clip one GeoJSON ring to the front hemisphere.
   * Returns array of closed unit-sphere paths {x,y,z} suitable for fill.
   */
  function clipRingToFront(ring, allRings, rotLon, rotLat) {
    if (!ring || ring.length < 3) return [];
    var pts = ring;
    if (pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) {
      pts = pts.slice(0, -1);
    }
    var n = pts.length;
    if (n < 3) return [];

    var rotated = [];
    var zs = [];
    for (var i = 0; i < n; i++) {
      var rp = rotatePoint(pts[i][0], pts[i][1], rotLon, rotLat);
      rotated.push(rp);
      zs.push(rp.z);
    }

    var segs = [];
    var cur = null;
    for (i = 0; i < n; i++) {
      var j = (i + 1) % n;
      var af = zs[i] >= -1e-12;
      var bf = zs[j] >= -1e-12;
      if (af && bf) {
        if (!cur) cur = [rotated[i]];
        cur.push(rotated[j]);
      } else if (af && !bf) {
        var H = horizonIntersect(pts[i], pts[j], rotLon, rotLat);
        if (!cur) cur = [rotated[i]];
        cur.push(H);
        segs.push(cur);
        cur = null;
      } else if (!af && bf) {
        H = horizonIntersect(pts[i], pts[j], rotLon, rotLat);
        cur = [H, rotated[j]];
      }
    }
    if (cur) {
      if (segs.length && zs[0] >= -1e-12) segs[0] = cur.concat(segs[0]);
      else segs.push(cur);
    }

    if (!segs.length) {
      if (zs.every(function (z) { return z >= -1e-12; })) {
        return [rotated];
      }
      return [];
    }

    var closed = [];
    for (var s = 0; s < segs.length; s++) {
      var seg = segs[s];
      if (seg.length < 2) continue;
      var a = seg[0];
      var b = seg[seg.length - 1];
      var onHz = Math.abs(a.z) < 1e-5 && Math.abs(b.z) < 1e-5;
      var path = seg.slice();
      if (onHz) {
        // Close from end (exit) back to start (entry) along best horizon arc
        path = path.concat(chooseHorizonArc(seg, b, a, allRings, rotLon, rotLat));
      }
      if (Math.abs(pathArea(path)) < 1e-6) continue;
      closed.push(path);
    }
    return closed;
  }

  function polygonCentroid(rings) {
    var ring = rings[0];
    if (!ring || ring.length < 3) return null;
    var sx = 0, sy = 0, n = 0;
    for (var i = 0; i < ring.length; i++) {
      sx += ring[i][0]; sy += ring[i][1]; n++;
    }
    return n ? [sx / n, sy / n] : null;
  }

  function featureCentroid(feat) {
    var coords = feat.geometry && feat.geometry.coordinates;
    if (!coords || !coords.length) return null;
    var sx = 0, sy = 0, n = 0;
    for (var i = 0; i < coords.length; i++) {
      var c = polygonCentroid(coords[i]);
      if (!c) continue;
      var w = Math.max(1, (coords[i][0] || []).length);
      sx += c[0] * w; sy += c[1] * w; n += w;
    }
    return n ? [sx / n, sy / n] : null;
  }

  function muteFill(code) {
    var h = 0;
    for (var i = 0; i < code.length; i++) h = (h * 31 + code.charCodeAt(i)) | 0;
    // Narrow warm-stone range so non-highlight land reads as one calm atlas tone
    var t = (Math.abs(h) % 5) / 5;
    var r = Math.round(220 + t * 6);
    var g = Math.round(210 + ((h >> 2) % 4) * 2);
    var b = Math.round(192 + ((h >> 5) % 4) * 2);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function createGlobe(opts) {
    opts = opts || {};
    var container = opts.container;
    var onCountry = typeof opts.onCountryClick === 'function' ? opts.onCountryClick : function () {};
    if (!container) throw new Error('world-globe: container required');

    container.classList.add('world-map-host');

    var canvas = document.createElement('canvas');
    canvas.className = 'world-globe-canvas';
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Interaktive 3D-Weltkugel · Interactive 3D world globe');
    container.appendChild(canvas);
    var ctx = canvas.getContext('2d', { alpha: false });

    var pickCanvas = document.createElement('canvas');
    var pickCtx = pickCanvas.getContext('2d', { willReadFrequently: true, alpha: false });

    var controls = document.createElement('div');
    controls.className = 'world-globe-controls';
    controls.innerHTML =
      '<button type="button" class="world-globe-zoom-btn" data-zoom="in" title="Vergrößern · Zoom in" aria-label="Vergrößern · Zoom in">' +
      '<span aria-hidden="true">+</span><span class="world-globe-zoom-tip"><span lang="de">Vergrößern</span> · Zoom in</span></button>' +
      '<button type="button" class="world-globe-zoom-btn" data-zoom="out" title="Verkleinern · Zoom out" aria-label="Verkleinern · Zoom out">' +
      '<span aria-hidden="true">−</span><span class="world-globe-zoom-tip"><span lang="de">Verkleinern</span> · Zoom out</span></button>';
    container.appendChild(controls);

    var rotLon = 12;
    var rotLat = 30;
    var zoom = 1;
    var dragging = false;
    var moved = false;
    var lastX = 0, lastY = 0;
    var pointerId = null;
    var hoverCode = null;
    var raf = 0;
    var visible = false;
    var features = [];
    var pickColorToCode = {};
    var codeCentroids = {};
    var featureRings = {}; // id -> all outer+hole rings for PIP
    var otherLabelMeta = [];

    function loadFeatures() {
      var gj = window.GG_WORLD_GEOJSON;
      features = (gj && gj.features) ? gj.features.slice() : [];
      var preferred = {
        CHN: [104, 35],
        USA: [-98, 39],
        DEU: [10.4, 52.4],
        ESP: [-4.2, 39.6],
        ITA: [12.8, 41.2],
        RUS: [95, 62],
        GBR: [-2.5, 54.2]
      };
      otherLabelMeta = [];
      for (var i = 0; i < features.length; i++) {
        var feat = features[i];
        var id = feat.properties && feat.properties.id;
        if (!id) continue;
        var rings = [];
        var coords = feat.geometry.coordinates;
        for (var p = 0; p < coords.length; p++) {
          for (var r = 0; r < coords[p].length; r++) rings.push(coords[p][r]);
        }
        featureRings[id] = rings;
        if (preferred[id]) {
          codeCentroids[id] = preferred[id];
        } else if (feat.properties.labelLon != null && feat.properties.labelLat != null) {
          codeCentroids[id] = [feat.properties.labelLon, feat.properties.labelLat];
        } else {
          codeCentroids[id] = featureCentroid(feat);
        }
        if (!HIGHLIGHT[id]) {
          otherLabelMeta.push({
            id: id,
            de: feat.properties.nameDe || feat.properties.name || id,
            en: feat.properties.nameEn || feat.properties.name || id,
            rank: feat.properties.labelRank != null ? feat.properties.labelRank : 99,
            minZoom: feat.properties.minZoom != null ? feat.properties.minZoom : 0,
            c: codeCentroids[id]
          });
        }
      }
      otherLabelMeta.sort(function (a, b) { return a.rank - b.rank; });

      var keys = Object.keys(HIGHLIGHT);
      for (var k = 0; k < keys.length; k++) {
        var code = keys[k];
        var rgb = [40 + k * 40, 80 + k * 30, 120 + k * 20];
        var hex = '#' + rgb.map(function (v) {
          var h = Math.min(255, v).toString(16);
          return h.length === 1 ? '0' + h : h;
        }).join('');
        pickColorToCode[hex] = code;
        HIGHLIGHT[code].pick = hex;
      }
    }
    loadFeatures();

    var lastCssW = 0, lastCssH = 0;
    function size() {
      var rect = container.getBoundingClientRect();
      var cssW = Math.max(280, Math.floor(rect.width || container.clientWidth || 560));
      var cssH = Math.max(280, Math.floor(Math.min(cssW, (window.innerHeight || 800) - 210)));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cssW !== lastCssW || cssH !== lastCssH || canvas.width !== Math.floor(cssW * dpr)) {
        canvas.style.width = cssW + 'px';
        canvas.style.height = cssH + 'px';
        canvas.width = Math.floor(cssW * dpr);
        canvas.height = Math.floor(cssH * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        pickCanvas.width = Math.floor(cssW);
        pickCanvas.height = Math.floor(cssH);
        lastCssW = cssW;
        lastCssH = cssH;
      }
      return { w: cssW, h: cssH };
    }

    function baseRadius(w, h) {
      // Keep a clear ring of surround around the sphere at default zoom
      return Math.min(w, h) * 0.405;
    }

    function toScreen(p, cx, cy, R) {
      return { x: cx + R * p.x, y: cy - R * p.y };
    }

    function drawClippedRing(targetCtx, ring, allRings, fill, stroke, lineWidth, cx, cy, R) {
      var paths = clipRingToFront(ring, allRings, rotLon, rotLat);
      for (var i = 0; i < paths.length; i++) {
        var path = paths[i];
        if (path.length < 3) continue;
        targetCtx.beginPath();
        for (var j = 0; j < path.length; j++) {
          var s = toScreen(path[j], cx, cy, R);
          if (j === 0) targetCtx.moveTo(s.x, s.y);
          else targetCtx.lineTo(s.x, s.y);
        }
        targetCtx.closePath();
        if (fill) {
          targetCtx.fillStyle = fill;
          targetCtx.fill();
        }
        if (stroke) {
          targetCtx.strokeStyle = stroke;
          targetCtx.lineWidth = lineWidth;
          targetCtx.stroke();
        }
      }
    }

    function drawCountries(targetCtx, w, h, R, cx, cy, forPick) {
      targetCtx.lineJoin = 'round';
      targetCtx.lineCap = 'round';
      // Pass 1: muted countries (skip for pick)
      for (var i = 0; i < features.length; i++) {
        var feat = features[i];
        var code = feat.properties && feat.properties.id;
        var hi = HIGHLIGHT[code];
        if (forPick && !hi) continue;
        if (!forPick && hi) continue;
        var fill = forPick ? hi.pick : muteFill(code);
        var stroke = forPick ? null : THEME.landStroke;
        var lw = 0.7;
        var allRings = featureRings[code] || [];
        var polys = feat.geometry.coordinates;
        for (var p = 0; p < polys.length; p++) {
          var rings = polys[p];
          // outer
          drawClippedRing(targetCtx, rings[0], allRings, fill, stroke, lw, cx, cy, R);
          // holes (e.g. Lesotho in South Africa): fill with ocean colour
          if (!forPick && rings.length > 1) {
            for (var hr = 1; hr < rings.length; hr++) {
              drawClippedRing(targetCtx, rings[hr], allRings, THEME.oceanHole, 'rgba(70,55,40,0.35)', 0.55, cx, cy, R);
            }
          }
        }
      }
      // Pass 2: highlights on top
      for (i = 0; i < features.length; i++) {
        feat = features[i];
        code = feat.properties && feat.properties.id;
        hi = HIGHLIGHT[code];
        if (!hi) continue;
        fill = forPick ? hi.pick : hi.color;
        stroke = forPick ? null : (hoverCode === code ? THEME.hiStrokeHover : THEME.hiStroke);
        lw = forPick ? 0 : (hoverCode === code ? 1.7 : 1.05);
        allRings = featureRings[code] || [];
        polys = feat.geometry.coordinates;
        for (p = 0; p < polys.length; p++) {
          rings = polys[p];
          drawClippedRing(targetCtx, rings[0], allRings, fill, stroke, lw, cx, cy, R);
        }
      }
    }

    function roundRect(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function boxesOverlap(a, b, pad) {
      pad = pad || 2;
      return !(a.x + a.w + pad < b.x || b.x + b.w + pad < a.x || a.y + a.h + pad < b.y || b.y + b.h + pad < a.y);
    }

    function drawLabels(w, h, R, cx, cy, placedShared) {
      var placed = placedShared || [];
      var margin = 10;
      // Reserve space for zoom controls (bottom-right)
      var ctrlPad = 56;
      var forbidden = [
        { x: w - ctrlPad - 8, y: h - ctrlPad * 2 - 16, w: ctrlPad + 4, h: ctrlPad * 2 + 12 }
      ];

      function inForbidden(box) {
        for (var i = 0; i < forbidden.length; i++) {
          if (boxesOverlap(box, forbidden[i], 4)) return true;
        }
        return false;
      }

      function onGlobeDisk(x, y, pad) {
        var dx = x - cx, dy = y - cy;
        return Math.sqrt(dx * dx + dy * dy) <= R - (pad || 0);
      }

      function tryPlace(label, anchorX, anchorY, color, pinR, fontSpec, padX, padY, bh, requireAnchorOnGlobe, allowOverhang) {
        ctx.font = fontSpec;
        var lines = String(label).split('\n');
        var tw = 0;
        for (var li = 0; li < lines.length; li++) {
          tw = Math.max(tw, ctx.measureText(lines[li]).width);
        }
        var bw = tw + padX * 2;
        var offsets = [
          [0, -18], [0, 22], [0, -32], [0, 34],
          [20, -12], [-20, -12], [22, 14], [-22, 14],
          [32, 0], [-32, 0], [16, -26], [-16, -26],
          [28, 20], [-28, 20], [0, -44], [42, 8], [-42, 8],
          [36, -18], [-36, -18]
        ];
        for (var oi = 0; oi < offsets.length; oi++) {
          var ox = offsets[oi][0], oy = offsets[oi][1];
          var bx = anchorX - bw / 2 + ox;
          var by = anchorY + oy - bh / 2;
          if (bx < margin || by < margin || bx + bw > w - margin || by + bh > h - margin) continue;
          var box = { x: bx, y: by, w: bw, h: bh };
          if (inForbidden(box)) continue;
          // Cream surround: allow a little overhang so Europe labels collide less
          if (allowOverhang) {
            if (!onGlobeDisk(anchorX, anchorY, -R * 0.02)) continue;
            var cornersOk = 0;
            if (onGlobeDisk(bx, by, -6)) cornersOk++;
            if (onGlobeDisk(bx + bw, by, -6)) cornersOk++;
            if (onGlobeDisk(bx, by + bh, -6)) cornersOk++;
            if (onGlobeDisk(bx + bw, by + bh, -6)) cornersOk++;
            if (cornersOk < 2) continue;
          } else {
            if (!onGlobeDisk(bx, by, 2) || !onGlobeDisk(bx + bw, by, 2) ||
                !onGlobeDisk(bx, by + bh, 2) || !onGlobeDisk(bx + bw, by + bh, 2)) continue;
          }
          if (requireAnchorOnGlobe && !onGlobeDisk(anchorX, anchorY, R * 0.04)) continue;
          var clash = false;
          for (var p = 0; p < placed.length; p++) {
            if (boxesOverlap(box, placed[p], 4)) { clash = true; break; }
          }
          if (clash) continue;
          placed.push(box);
          // Frosted cream chip
          ctx.fillStyle = 'rgba(255, 252, 247, 0.9)';
          roundRect(ctx, bx, by, bw, bh, 7);
          ctx.fill();
          ctx.strokeStyle = color ? 'rgba(31, 41, 51, 0.14)' : 'rgba(31, 41, 51, 0.10)';
          ctx.lineWidth = 1;
          roundRect(ctx, bx, by, bw, bh, 7);
          ctx.stroke();
          if (color) {
            ctx.fillStyle = color;
            ctx.fillRect(bx + 1, by + 3, 3, bh - 6);
          }
          ctx.fillStyle = '#1f2933';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          if (lines.length === 1) {
            ctx.fillText(lines[0], bx + bw / 2 + (color ? 1 : 0), by + bh / 2);
          } else {
            var lh = 11;
            var startY = by + bh / 2 - ((lines.length - 1) * lh) / 2;
            for (var lj = 0; lj < lines.length; lj++) {
              ctx.fillText(lines[lj], bx + bw / 2 + (color ? 1 : 0), startY + lj * lh);
            }
          }
          if (color) {
            ctx.beginPath();
            ctx.fillStyle = color;
            ctx.arc(anchorX, anchorY, pinR, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,252,247,0.95)';
            ctx.lineWidth = 1.3;
            ctx.stroke();
          }
          return true;
        }
        return false;
      }

      ctx.save();
      // Place smaller European highlights first so they claim space before Russia/China/USA
      var codes = ['DEU', 'ITA', 'ESP', 'GBR', 'CHN', 'USA', 'RUS'];
      for (var i = 0; i < codes.length; i++) {
        var code = codes[i];
        var meta = HIGHLIGHT[code];
        if (!meta) continue;
        var c = codeCentroids[code];
        if (!c) continue;
        var pt = project(c[0], c[1], rotLon, rotLat, cx, cy, R);
        // Hide when on/near limb so labels stay on the visible globe
        if (!pt || pt.z < 0.42) continue;
        var dx = pt.x - cx, dy = pt.y - cy;
        if (Math.sqrt(dx * dx + dy * dy) > R * 0.86) continue;
        // Two-line bilingual chips are narrower — helps Europe
        var label = meta.de === meta.en ? meta.de : (meta.de + '\n' + meta.en);
        var two = meta.de !== meta.en;
        tryPlace(label, pt.x, pt.y, meta.color, hoverCode === code ? 4.5 : 3.2,
          '600 11px system-ui, -apple-system, Segoe UI, sans-serif',
          two ? 10 : 9, two ? 4 : 5, two ? 28 : 19, true, true);
      }

      if (zoom >= 1.45) {
        var rankLimit = zoom >= 2.5 ? 5 : zoom >= 2.0 ? 3 : zoom >= 1.65 ? 2 : 1;
        var zGate = zoom >= 2.3 ? 0 : zoom >= 1.85 ? 1.5 : 3;
        var maxOther = zoom >= 2.3 ? 20 : zoom >= 1.85 ? 10 : 5;
        var placedOther = 0;
        for (var oi = 0; oi < otherLabelMeta.length; oi++) {
          if (placedOther >= maxOther) break;
          var om = otherLabelMeta[oi];
          if (om.rank > rankLimit) continue;
          if (om.minZoom > zGate) continue;
          if (!om.c) continue;
          pt = project(om.c[0], om.c[1], rotLon, rotLat, cx, cy, R);
          if (!pt || pt.z < 0.55) continue;
          dx = pt.x - cx; dy = pt.y - cy;
          if (Math.sqrt(dx * dx + dy * dy) > R * 0.78) continue;
          var twoLine = false;
          if (om.de === om.en) {
            label = om.de;
          } else {
            label = om.de + ' · ' + om.en;
            if (label.length > 28) {
              // Keep both languages on two lines rather than dropping English
              label = om.de + '\n' + om.en;
              twoLine = true;
            }
          }
          var fontSpec = twoLine || label.length > 26
            ? '500 9px system-ui, -apple-system, Segoe UI, sans-serif'
            : '500 10px system-ui, -apple-system, Segoe UI, sans-serif';
          var bh = twoLine ? 28 : 16;
          var padY = twoLine ? 4 : 3;
          if (tryPlace(label, pt.x, pt.y, null, 0, fontSpec, 5, padY, bh, true, false)) {
            placedOther++;
          }
        }
      }
      ctx.restore();
      return placed;
    }


    function formatLon(lon) {
      var L = ((lon + 540) % 360) - 180;
      if (Math.abs(L) < 0.01) return '0°';
      if (L > 0) return Math.round(L) + '°O · ' + Math.round(L) + '°E';
      return Math.round(-L) + '°W';
    }

    function formatLat(lat) {
      if (Math.abs(lat) < 0.01) return 'Äquator · Equator';
      if (lat > 0) return Math.round(lat) + '°N';
      return Math.round(-lat) + '°S';
    }

    function drawGraticuleLines(R, cx, cy) {
      ctx.save();
      ctx.strokeStyle = THEME.grat;
      ctx.lineWidth = 0.75;
      var latStep = 30, lonStep = 30;
      for (var lat = -60; lat <= 60; lat += latStep) {
        ctx.beginPath();
        var started = false;
        for (var lon = -180; lon <= 180; lon += 3) {
          var pt = project(lon, lat, rotLon, rotLat, cx, cy, R);
          if (!pt) { started = false; continue; }
          if (!started) { ctx.moveTo(pt.x, pt.y); started = true; }
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
      for (var lon2 = -180; lon2 < 180; lon2 += lonStep) {
        ctx.beginPath();
        started = false;
        for (var lat2 = -80; lat2 <= 80; lat2 += 3) {
          var pt2 = project(lon2, lat2, rotLon, rotLat, cx, cy, R);
          if (!pt2) { started = false; continue; }
          if (!started) { ctx.moveTo(pt2.x, pt2.y); started = true; }
          else ctx.lineTo(pt2.x, pt2.y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawGraticuleLabels(w, h, R, cx, cy, placedShared) {
      var placed = placedShared || [];
      var margin = 10;
      var ctrlPad = 56;
      var forbidden = [
        { x: w - ctrlPad - 8, y: h - ctrlPad * 2 - 16, w: ctrlPad + 4, h: ctrlPad * 2 + 12 }
      ];
      ctx.save();
      ctx.font = '600 11px system-ui, -apple-system, Segoe UI, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      function placeGratLabel(text, x, y) {
        var tw = ctx.measureText(text).width;
        var bw = tw + 10, bh = 17;
        var candidates = [[0, 0], [0, -12], [0, 12], [14, 0], [-14, 0], [10, -10], [-10, -10]];
        for (var ci = 0; ci < candidates.length; ci++) {
          var lx = x + candidates[ci][0], ly = y + candidates[ci][1];
          var box = { x: lx - bw / 2, y: ly - bh / 2, w: bw, h: bh };
          if (box.x < margin || box.y < margin || box.x + box.w > w - margin || box.y + box.h > h - margin) continue;
          var dx1 = box.x - cx, dy1 = box.y - cy;
          var dx2 = box.x + box.w - cx, dy2 = box.y + box.h - cy;
          // Prefer labels on the globe; allow a little overhang into cream surround
          var c0 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
          var c1 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
          var c2 = Math.sqrt((box.x - cx) * (box.x - cx) + (box.y + box.h - cy) * (box.y + box.h - cy));
          var c3 = Math.sqrt((box.x + box.w - cx) * (box.x + box.w - cx) + (box.y - cy) * (box.y - cy));
          var inside = 0;
          if (c0 <= R + 4) inside++;
          if (c1 <= R + 4) inside++;
          if (c2 <= R + 4) inside++;
          if (c3 <= R + 4) inside++;
          if (inside < 3) continue;
          var blocked = false;
          for (var fi = 0; fi < forbidden.length; fi++) {
            if (boxesOverlap(box, forbidden[fi], 4)) { blocked = true; break; }
          }
          if (blocked) continue;
          for (var pi = 0; pi < placed.length; pi++) {
            if (boxesOverlap(box, placed[pi], 4)) { blocked = true; break; }
          }
          if (blocked) continue;
          placed.push(box);
          ctx.fillStyle = 'rgba(255, 252, 247, 0.88)';
          roundRect(ctx, box.x, box.y, box.w, box.h, 5);
          ctx.fill();
          ctx.strokeStyle = 'rgba(45, 70, 90, 0.16)';
          ctx.lineWidth = 1;
          roundRect(ctx, box.x, box.y, box.w, box.h, 5);
          ctx.stroke();
          ctx.fillStyle = 'rgba(31, 41, 51, 0.78)';
          ctx.fillText(text, lx, ly);
          return true;
        }
        return false;
      }

      var specialLats = [0, 30, -30, 60, -60];
      for (var si = 0; si < specialLats.length; si++) {
        var la = specialLats[si];
        for (var dlon = 0; dlon <= 165; dlon += 15) {
          var candidates = [rotLon + dlon, rotLon - dlon];
          var ok = false;
          for (var ci = 0; ci < candidates.length; ci++) {
            var ptL = project(candidates[ci], la, rotLon, rotLat, cx, cy, R);
            if (ptL && ptL.z > 0.48) {
              if (placeGratLabel(formatLat(la), ptL.x, ptL.y)) { ok = true; break; }
            }
          }
          if (ok) break;
        }
      }

      var specialLons = [0, 30, 60, 90, 120, 150, -30, -60, -90, -120, -150];
      for (si = 0; si < specialLons.length; si++) {
        var lo = specialLons[si];
        for (var dlat = 0; dlat <= 55; dlat += 10) {
          candidates = [dlat, -dlat];
          ok = false;
          for (ci = 0; ci < candidates.length; ci++) {
            ptL = project(lo, candidates[ci], rotLon, rotLat, cx, cy, R);
            if (ptL && ptL.z > 0.5) {
              if (placeGratLabel(formatLon(lo), ptL.x, ptL.y)) { ok = true; break; }
            }
          }
          if (ok) break;
        }
      }
      ctx.restore();
      return placed;
    }


    function render() {
      if (!visible) return;
      var dim = size();
      var w = dim.w, h = dim.h;
      var cx = w / 2, cy = h / 2;
      var R = baseRadius(w, h) * zoom;

      ctx.fillStyle = THEME.surround;
      ctx.fillRect(0, 0, w, h);

      var glow = ctx.createRadialGradient(cx, cy, R * 0.55, cx, cy, R * 1.22);
      glow.addColorStop(0, THEME.atmosphere0);
      glow.addColorStop(1, THEME.atmosphere1);
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(R * 1.22, 1), 0, Math.PI * 2);
      ctx.fill();

      // Soft drop shadow under the sphere
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.92, R * 0.62, R * 0.08, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(60, 50, 35, 0.10)';
      ctx.fill();

      var ocean = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, Math.max(R * 0.1, 1), cx, cy, Math.max(R, 1));
      ocean.addColorStop(0, THEME.ocean0);
      ocean.addColorStop(0.55, THEME.ocean1);
      ocean.addColorStop(1, THEME.ocean2);
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(R, 1), 0, Math.PI * 2);
      ctx.fillStyle = ocean;
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(R, 1), 0, Math.PI * 2);
      ctx.clip();
      drawGraticuleLines(R, cx, cy);
      drawCountries(ctx, w, h, R, cx, cy, false);
      var shade = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, Math.max(R * 0.2, 1), cx, cy, Math.max(R, 1));
      // Soft limb vignette — keep land readable at the horizon
      shade.addColorStop(0, THEME.shade0);
      shade.addColorStop(0.72, THEME.shade1);
      shade.addColorStop(1, THEME.shade2);
      ctx.fillStyle = shade;
      ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
      ctx.restore();

      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(R, 1), 0, Math.PI * 2);
      ctx.strokeStyle = THEME.rim;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Labels after land so they are not painted over; shared collision list
      // Country names first (higher priority), then graticule degree labels
      var placed = [];
      placed = drawLabels(w, h, R, cx, cy, placed);
      drawGraticuleLabels(w, h, R, cx, cy, placed);

      pickCtx.fillStyle = '#000000';
      pickCtx.fillRect(0, 0, w, h);
      pickCtx.save();
      pickCtx.beginPath();
      pickCtx.arc(cx, cy, Math.max(R, 1), 0, Math.PI * 2);
      pickCtx.clip();
      drawCountries(pickCtx, w, h, R, cx, cy, true);
      var codes = Object.keys(HIGHLIGHT);
      for (var i = 0; i < codes.length; i++) {
        var code = codes[i];
        var c = codeCentroids[code];
        if (!c) continue;
        var pt = project(c[0], c[1], rotLon, rotLat, cx, cy, R);
        if (!pt || pt.z < 0.12) continue;
        var pad = (code === 'DEU' || code === 'ITA' || code === 'ESP' || code === 'GBR') ? 18 : 12;
        pickCtx.beginPath();
        pickCtx.fillStyle = HIGHLIGHT[code].pick;
        pickCtx.arc(pt.x, pt.y, pad, 0, Math.PI * 2);
        pickCtx.fill();
      }
      pickCtx.restore();
    }

    function schedule() {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        render();
      });
    }

    function setZoom(z) {
      zoom = Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, z));
      schedule();
    }

    function pickAt(cssX, cssY) {
      var x = Math.max(0, Math.min(pickCanvas.width - 1, Math.floor(cssX)));
      var y = Math.max(0, Math.min(pickCanvas.height - 1, Math.floor(cssY)));
      var pix = pickCtx.getImageData(x, y, 1, 1).data;
      if (pix[0] === 0 && pix[1] === 0 && pix[2] === 0) return null;
      var hex = '#' + [pix[0], pix[1], pix[2]].map(function (v) {
        var h = v.toString(16);
        return h.length === 1 ? '0' + h : h;
      }).join('');
      return pickColorToCode[hex] || null;
    }

    function localXY(ev) {
      var rect = canvas.getBoundingClientRect();
      return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
    }

    function onPointerDown(ev) {
      if (ev.button != null && ev.button !== 0) return;
      pointerId = ev.pointerId;
      try { canvas.setPointerCapture(pointerId); } catch (e) {}
      dragging = true;
      moved = false;
      lastX = ev.clientX;
      lastY = ev.clientY;
      canvas.style.cursor = 'grabbing';
    }
    function onPointerMove(ev) {
      if (!dragging || (pointerId != null && ev.pointerId !== pointerId)) {
        if (!dragging) {
          var p = localXY(ev);
          var code = pickAt(p.x, p.y);
          if (code !== hoverCode) {
            hoverCode = code;
            canvas.style.cursor = code ? 'pointer' : 'grab';
            schedule();
          }
        }
        return;
      }
      var dx = ev.clientX - lastX;
      var dy = ev.clientY - lastY;
      if (Math.abs(dx) + Math.abs(dy) > 3) moved = true;
      lastX = ev.clientX;
      lastY = ev.clientY;
      rotLon = ((rotLon - dx * 0.35 / zoom) + 540) % 360 - 180;
      rotLat = Math.max(-80, Math.min(80, rotLat - dy * 0.3 / zoom));
      schedule();
    }
    function onPointerUp(ev) {
      if (pointerId != null && ev.pointerId !== pointerId) return;
      var wasMoved = moved;
      dragging = false;
      pointerId = null;
      canvas.style.cursor = 'grab';
      if (!wasMoved) {
        var p = localXY(ev);
        var code = pickAt(p.x, p.y);
        if (!code) { render(); code = pickAt(p.x, p.y); }
        if (code && HIGHLIGHT[code]) {
          onCountry(HIGHLIGHT[code].country, HIGHLIGHT[code]);
        }
      }
      moved = false;
    }
    function onPointerCancel() {
      dragging = false;
      pointerId = null;
      moved = false;
      canvas.style.cursor = 'grab';
    }

    function onWheel(ev) {
      ev.preventDefault();
      var factor = ev.deltaY > 0 ? (1 / ZOOM_STEP) : ZOOM_STEP;
      // trackpad pinch often sends ctrl+wheel
      if (ev.ctrlKey) factor = Math.exp(-ev.deltaY * 0.01);
      setZoom(zoom * factor);
      moved = true; // ensure no click
    }

    controls.addEventListener('click', function (ev) {
      var btn = ev.target.closest('[data-zoom]');
      if (!btn) return;
      ev.preventDefault();
      ev.stopPropagation();
      if (btn.getAttribute('data-zoom') === 'in') setZoom(zoom * ZOOM_STEP);
      else setZoom(zoom / ZOOM_STEP);
    });

    canvas.style.cursor = 'grab';
    canvas.style.touchAction = 'none';
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointercancel', onPointerCancel);
    canvas.addEventListener('lostpointercapture', onPointerCancel);
    canvas.addEventListener('wheel', onWheel, { passive: false });

    var onResize = function () { if (visible) schedule(); };
    window.addEventListener('resize', onResize);

    var api = {
      show: function () {
        visible = true;
        container.hidden = false;
        schedule();
        setTimeout(function () { if (visible) schedule(); }, 50);
      },
      hide: function () {
        visible = false;
        container.hidden = true;
      },
      isVisible: function () { return visible; },
      resize: function () { if (visible) schedule(); },
      getRotation: function () { return { lon: rotLon, lat: rotLat }; },
      setRotation: function (lon, lat) {
        rotLon = lon; rotLat = lat;
        if (visible) { render(); } else { schedule(); }
      },
      getZoom: function () { return zoom; },
      setZoom: function (z) { setZoom(z); },
      getHighlightScreenPoints: function () {
        var w = lastCssW || size().w, h = lastCssH || size().h;
        if (!lastCssW || !lastCssH) { size(); w = lastCssW; h = lastCssH; }
        var cx = w / 2, cy = h / 2;
        var R = baseRadius(w, h) * zoom;
        var out = {};
        var codes = Object.keys(HIGHLIGHT);
        for (var i = 0; i < codes.length; i++) {
          var code = codes[i];
          var c = codeCentroids[code];
          if (!c) continue;
          var pt = project(c[0], c[1], rotLon, rotLat, cx, cy, R);
          if (!pt || pt.z < 0.12) continue;
          out[HIGHLIGHT[code].country] = { x: pt.x, y: pt.y, z: pt.z, iso: code };
        }
        return out;
      },
      destroy: function () {
        visible = false;
        window.removeEventListener('resize', onResize);
        canvas.removeEventListener('pointerdown', onPointerDown);
        canvas.removeEventListener('pointermove', onPointerMove);
        canvas.removeEventListener('pointerup', onPointerUp);
        canvas.removeEventListener('pointercancel', onPointerCancel);
        canvas.removeEventListener('wheel', onWheel);
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
        if (controls.parentNode) controls.parentNode.removeChild(controls);
        if (container._ggGlobe === api) container._ggGlobe = null;
      },
      HIGHLIGHT: HIGHLIGHT,
      debugPick: function (cssX, cssY) {
        render();
        var code = pickAt(cssX, cssY);
        var x = Math.max(0, Math.min(pickCanvas.width - 1, Math.floor(cssX)));
        var y = Math.max(0, Math.min(pickCanvas.height - 1, Math.floor(cssY)));
        var pix = pickCtx.getImageData(x, y, 1, 1).data;
        return { code: code, pix: [pix[0], pix[1], pix[2], pix[3]], map: pickColorToCode, x: x, y: y };
      }
    };
    container._ggGlobe = api;
    return api;
  }

  window.GG_WORLD_GLOBE = {
    create: createGlobe,
    HIGHLIGHT: HIGHLIGHT
  };
})();
