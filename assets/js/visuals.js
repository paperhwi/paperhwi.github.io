/* ==========================================================================
   visuals.js — Interactive Scientific Canvas Visualizations (100% English)
   High-DPI, calm editorial palette (Navy #0a1c30, Teal #2dd4bf, Orange #e8834a),
   with Pause/Resume controls inspired by joonanlab.github.io.
   ========================================================================== */
(function () {
  function seededRandom(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  }

  function gaussian(rand) {
    var u = 0, v = 0;
    while (u === 0) u = rand();
    while (v === 0) v = rand();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  }

  function setupCanvas(canvas, w, h) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.aspectRatio = w + ' / ' + h;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function attachController(canvas, drawFn, w, h) {
    var ctx = setupCanvas(canvas, w, h);
    var paused = false;
    var t = 0;
    var raf = null;
    var pointer = { x: -999, y: -999 };

    var ctrlBtn = document.querySelector('[data-viz-ctrl="' + canvas.id + '"]');
    if (ctrlBtn) {
      ctrlBtn.addEventListener('click', function () {
        paused = !paused;
        ctrlBtn.textContent = paused ? 'Resume' : 'Pause';
      });
    }

    canvas.addEventListener('mousemove', function (e) {
      var rect = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * w;
      pointer.y = ((e.clientY - rect.top) / rect.height) * h;
    });
    canvas.addEventListener('mouseleave', function () {
      pointer.x = -999;
      pointer.y = -999;
    });

    function frame() {
      if (!paused) t += 0.016;
      drawFn(ctx, w, h, t, pointer);
      raf = requestAnimationFrame(frame);
    }
    frame();
    return function () { if (raf) cancelAnimationFrame(raf); };
  }

  /* ------------------------------------------------------------------------
     1. Homepage Hero: Multi-Omics Research Manifold (UMAP-style)
     ------------------------------------------------------------------------ */
  function initHomeViz(canvas) {
    var W = 540, H = 410;
    var rand = seededRandom(202612);
    var clusters = [
      { label: 'Generative Omics', cx: 146, cy: 118, rx: 46, ry: 32, color: '#2dd4bf', n: 100 },
      { label: 'Neuro-Oncology', cx: 382, cy: 114, rx: 52, ry: 34, color: '#e8834a', n: 115 },
      { label: 'Multi-Organ & Immunity', cx: 404, cy: 256, rx: 48, ry: 32, color: '#7cb7e8', n: 100 },
      { label: 'Stem Cell Biology', cx: 252, cy: 294, rx: 48, ry: 30, color: '#86efac', n: 95 },
      { label: 'Research Platform', cx: 126, cy: 232, rx: 40, ry: 28, color: '#d8cbb5', n: 75 }
    ];

    var bgPts = [];
    for (var b = 0; b < 170; b++) {
      bgPts.push({
        x: 56 + rand() * (W - 104),
        y: 44 + rand() * (H - 96),
        r: 1.1 + rand() * 1.1,
        ph: rand() * Math.PI * 2
      });
    }

    var pts = [];
    clusters.forEach(function (c, ci) {
      for (var i = 0; i < c.n; i++) {
        var gx = gaussian(rand) * c.rx * 0.56;
        var gy = gaussian(rand) * c.ry * 0.56;
        pts.push({
          ci: ci,
          bx: c.cx + gx,
          by: c.cy + gy,
          r: 1.4 + rand() * 1.6,
          ph: rand() * Math.PI * 2,
          amp: 1.2 + rand() * 1.8,
          alpha: 0.45 + rand() * 0.5
        });
      }
    });

    attachController(canvas, function (ctx, w, h, t, pointer) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Subtle coordinate axes (left & bottom)
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(42, 26);
      ctx.lineTo(42, h - 42);
      ctx.lineTo(w - 24, h - 42);
      ctx.stroke();

      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('UMAP 1', w - 68, h - 24);
      ctx.save();
      ctx.translate(22, 86);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('UMAP 2', 0, 0);
      ctx.restore();

      // Detect hovered cluster
      var hovered = -1;
      clusters.forEach(function (c, ci) {
        var dx = pointer.x - c.cx;
        var dy = pointer.y - c.cy;
        if (dx * dx + dy * dy < 68 * 68) hovered = ci;
      });

      // Background manifold cells
      bgPts.forEach(function (p) {
        ctx.fillStyle = 'rgba(255,255,255,0.10)';
        ctx.beginPath();
        ctx.arc(p.x + Math.sin(t * 0.6 + p.ph) * 0.9, p.y + Math.cos(t * 0.5 + p.ph) * 0.9, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Connecting manifold bridges
      var bridges = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 2], [3, 1]];
      ctx.strokeStyle = 'rgba(255,255,255,0.09)';
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      bridges.forEach(function (br) {
        var a = clusters[br[0]], b = clusters[br[1]];
        ctx.beginPath();
        ctx.moveTo(a.cx, a.cy);
        ctx.quadraticCurveTo((a.cx + b.cx) / 2, (a.cy + b.cy) / 2 - 14, b.cx, b.cy);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Moving signal pulse along bridge 0 -> 1 -> 2
      var u = (t * 0.22) % 1;
      var px = clusters[0].cx + (clusters[1].cx - clusters[0].cx) * u;
      var py = clusters[0].cy + (clusters[1].cy - clusters[0].cy) * u - Math.sin(u * Math.PI) * 10;
      ctx.fillStyle = 'rgba(45,212,191,0.9)';
      ctx.beginPath();
      ctx.arc(px, py, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Cluster ellipses & points
      clusters.forEach(function (c, ci) {
        var active = hovered === -1 || hovered === ci;
        ctx.strokeStyle = c.color;
        ctx.globalAlpha = hovered === ci ? 0.65 : 0.26;
        ctx.lineWidth = hovered === ci ? 1.5 : 1;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.ellipse(c.cx, c.cy, c.rx, c.ry, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;
      });

      pts.forEach(function (p) {
        var c = clusters[p.ci];
        var dim = hovered !== -1 && hovered !== p.ci ? 0.18 : 1;
        var x = p.bx + Math.sin(t * 0.9 + p.ph) * p.amp;
        var y = p.by + Math.cos(t * 0.8 + p.ph) * p.amp;
        ctx.fillStyle = c.color;
        ctx.globalAlpha = p.alpha * dim;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Cluster labels
      clusters.forEach(function (c, ci) {
        var isHov = hovered === ci;
        ctx.font = (isHov ? '600 11px' : '500 10.5px') + ' "IBM Plex Mono", monospace';
        ctx.fillStyle = isHov ? '#ffffff' : 'rgba(246,244,239,0.88)';
        var ly = ci < 2 ? c.cy - c.ry - 14 : c.cy + c.ry + 18;
        var tw = ctx.measureText(c.label).width;
        ctx.fillText(c.label, c.cx - tw / 2, ly);
      });

      // Top-left title tag
      ctx.fillStyle = 'rgba(255,255,255,0.52)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('RESEARCH MANIFOLD · 5 PILLARS · 13 PROJECTS', 54, 34);
    }, W, H);
  }

  /* ------------------------------------------------------------------------
     2. Pillar 01: Bulk -> Latent Diffusion -> Single-Cell States
     ------------------------------------------------------------------------ */
  function initGenerativeViz(canvas) {
    var W = 520, H = 330;
    var rand = seededRandom(101);
    var origin = { x: 86, y: 170 };
    var targets = [
      { label: 'State A (PBiSC)', x: 410, y: 84, color: '#2dd4bf', pts: [] },
      { label: 'State B (Rare ASC)', x: 422, y: 174, color: '#e8834a', pts: [] },
      { label: 'State C (Myeloid)', x: 400, y: 258, color: '#7cb7e8', pts: [] }
    ];
    targets.forEach(function (tg) {
      for (var i = 0; i < 36; i++) {
        tg.pts.push({
          x: tg.x + gaussian(rand) * 18,
          y: tg.y + gaussian(rand) * 16,
          r: 1.5 + rand() * 1.8
        });
      }
    });

    var originPts = [];
    for (var k = 0; k < 28; k++) {
      originPts.push({ x: origin.x + gaussian(rand) * 12, y: origin.y + gaussian(rand) * 14, r: 1.5 + rand() * 1.5 });
    }

    attachController(canvas, function (ctx, w, h, t) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Background drift vector field
      ctx.strokeStyle = 'rgba(255,255,255,0.12)';
      ctx.lineWidth = 1;
      for (var gx = 36; gx < w - 24; gx += 36) {
        for (var gy = 38; gy < h - 34; gy += 34) {
          var ang = Math.atan2((170 - gy) * 0.002 + Math.sin(gx * 0.015) * 0.18, 1);
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.lineTo(gx + Math.cos(ang) * 10, gy + Math.sin(ang) * 10);
          ctx.stroke();
        }
      }

      // Origin bulk distribution
      originPts.forEach(function (p) {
        ctx.fillStyle = 'rgba(216,203,181,0.72)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = 'rgba(246,244,239,0.86)';
      ctx.font = '500 10.5px "IBM Plex Mono", monospace';
      ctx.fillText('Bulk prior', origin.x - 32, origin.y + 38);

      // Diffusion trajectories & target states
      var prog = (t * 0.28) % 1;
      targets.forEach(function (tg, idx) {
        // Dashed target boundary
        ctx.strokeStyle = tg.color;
        ctx.globalAlpha = 0.35;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(tg.x, tg.y, 32, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.globalAlpha = 1;

        // Target single cells
        tg.pts.forEach(function (p) {
          ctx.fillStyle = tg.color;
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Trajectory curve
        var ctrlX = (origin.x + tg.x) / 2;
        var ctrlY = origin.y + (tg.y - origin.y) * 0.45 + (idx === 1 ? -14 : 0);
        ctx.strokeStyle = tg.color;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.moveTo(origin.x, origin.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tg.x, tg.y);
        ctx.stroke();
        ctx.globalAlpha = 1;

        // Moving sampled particle along trajectory
        var u = (prog + idx * 0.24) % 1;
        var inv = 1 - u;
        var px = inv * inv * origin.x + 2 * inv * u * ctrlX + u * u * tg.x;
        var py = inv * inv * origin.y + 2 * inv * u * ctrlY + u * u * tg.y;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = tg.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Label
        ctx.fillStyle = '#f6f4ef';
        ctx.font = '500 10.5px "IBM Plex Mono", monospace';
        ctx.fillText(tg.label, tg.x - 42, tg.y - 38);
      });

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('CONDITIONAL LATENT DIFFUSION · SYNTHETIC ILLUSTRATION', 20, h - 14);
    }, W, H);
  }

  /* ------------------------------------------------------------------------
     3. Pillar 02: Glioma Immune & Lineage Continuum
     ------------------------------------------------------------------------ */
  function initNeuroViz(canvas) {
    var W = 520, H = 330;
    var rand = seededRandom(202);
    var samples = [];
    for (var i = 0; i < 180; i++) {
      var xNorm = rand();
      var yNorm = Math.max(0.08, Math.min(0.92, 0.5 + (xNorm - 0.5) * 0.35 + gaussian(rand) * 0.2));
      var group = xNorm < 0.3 ? 0 : (xNorm < 0.68 ? 1 : 2);
      samples.push({
        x: 56 + xNorm * (W - 96),
        y: 44 + (1 - yNorm) * (H - 100),
        group: group,
        r: 2 + rand() * 1.7,
        ph: rand() * Math.PI * 2
      });
    }
    var colors = ['#7cb7e8', '#d8cbb5', '#e8834a'];

    attachController(canvas, function (ctx, w, h, t) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Axes
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(46, 30);
      ctx.lineTo(46, h - 48);
      ctx.lineTo(w - 24, h - 48);
      ctx.stroke();

      // Zone dividers
      var z1 = 56 + 0.3 * (w - 96);
      var z2 = 56 + 0.68 * (w - 96);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.setLineDash([4, 4]);
      [z1, z2].forEach(function (zx) {
        ctx.beginPath();
        ctx.moveTo(zx, 34);
        ctx.lineTo(zx, h - 48);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Moving scan highlight bar
      var scanX = 56 + ((t * 0.14) % 1) * (w - 96);
      var grad = ctx.createLinearGradient(scanX - 30, 0, scanX + 30, 0);
      grad.addColorStop(0, 'rgba(45,212,191,0)');
      grad.addColorStop(0.5, 'rgba(45,212,191,0.12)');
      grad.addColorStop(1, 'rgba(45,212,191,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(scanX - 30, 34, 60, h - 82);

      // Points
      samples.forEach(function (s) {
        var near = Math.abs(s.x - scanX) < 28;
        ctx.fillStyle = colors[s.group];
        ctx.globalAlpha = near ? 0.96 : 0.62;
        ctx.beginPath();
        ctx.arc(s.x, s.y + Math.sin(t + s.ph) * 0.9, near ? s.r + 0.9 : s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Zone labels
      ctx.font = '600 10.5px "IBM Plex Mono", monospace';
      ctx.fillStyle = '#7cb7e8';
      ctx.fillText('IMMUNE-LOW', 74, 48);
      ctx.fillStyle = '#d8cbb5';
      ctx.fillText('INTERMEDIATE', z1 + 36, 48);
      ctx.fillStyle = '#e8834a';
      ctx.fillText('IMMUNE-HIGH', z2 + 24, 48);

      // Axis labels
      ctx.fillStyle = 'rgba(255,255,255,0.55)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('TRANSCRIPTOMIC IMMUNE CONTINUUM →', 165, h - 22);
      ctx.save();
      ctx.translate(22, 212);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('DEVELOPMENTAL LINEAGE AXIS', 0, 0);
      ctx.restore();
    }, W, H);
  }

  /* ------------------------------------------------------------------------
     4. Pillar 03: Four-Organ Cross-Tissue Coupling Network
     ------------------------------------------------------------------------ */
  function initMultiOrganViz(canvas) {
    var W = 520, H = 330;
    var nodes = [
      { id: 'Bone', sub: 'Whole Bone', x: 132, y: 102, color: '#2dd4bf' },
      { id: 'Muscle', sub: 'Skeletal Muscle', x: 388, y: 102, color: '#e8834a' },
      { id: 'Adipose', sub: 'Visceral WAT', x: 132, y: 238, color: '#d8cbb5' },
      { id: 'Liver', sub: 'Periportal Liver', x: 388, y: 238, color: '#7cb7e8' }
    ];
    var edges = [
      [0, 1, 2.2], [0, 2, 1.5], [1, 2, 1.8],
      [1, 3, 1.6], [0, 3, 1.3], [2, 3, 1.4]
    ];

    attachController(canvas, function (ctx, w, h, t) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Edges & pulses
      edges.forEach(function (e, idx) {
        var a = nodes[e[0]], b = nodes[e[1]];
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = e[2];
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        var u = (t * 0.25 + idx * 0.17) % 1;
        var px = a.x + (b.x - a.x) * u;
        var py = a.y + (b.y - a.y) * u;
        ctx.fillStyle = idx % 2 === 0 ? '#2dd4bf' : '#e8834a';
        ctx.beginPath();
        ctx.arc(px, py, 3, 0, Math.PI * 2);
        ctx.fill();
      });

      // Center hub badge
      ctx.fillStyle = '#0f2942';
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f6f4ef';
      ctx.font = '600 9.5px "IBM Plex Mono", monospace';
      ctx.fillText('SERUM', w / 2 - 15, h / 2 - 2);
      ctx.fillStyle = 'rgba(255,255,255,0.58)';
      ctx.font = '400 8.5px "IBM Plex Mono", monospace';
      ctx.fillText('AXIS', w / 2 - 11, h / 2 + 11);

      // Organ nodes
      nodes.forEach(function (n, idx) {
        var pulse = 1 + Math.sin(t * 2 + idx) * 0.08;
        ctx.strokeStyle = n.color;
        ctx.globalAlpha = 0.28;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 34 * pulse, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#0f2942';
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = '600 11px "IBM Plex Mono", monospace';
        var tw = ctx.measureText(n.id).width;
        ctx.fillText(n.id, n.x - tw / 2, n.y + 4);

        ctx.fillStyle = 'rgba(255,255,255,0.58)';
        ctx.font = '400 10px "IBM Plex Mono", monospace';
        var sw = ctx.measureText(n.sub).width;
        ctx.fillText(n.sub, n.x - sw / 2, n.y + 44);
      });

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('2×2 FACTORIAL CROSS-ORGAN COUPLING · CONCEPTUAL GRAPH', 20, h - 14);
    }, W, H);
  }

  /* ------------------------------------------------------------------------
     5. Pillar 04: Stem Cell Biology & Progenitor Rejuvenation
     ------------------------------------------------------------------------ */
  function initStemViz(canvas) {
    var W = 520, H = 330;
    var donor = { x: 118, y: 162, r: 44 };
    var recipient = { x: 356, y: 162, r: 54 };
    var progenies = [
      { x: 452, y: 98, r: 16 },
      { x: 468, y: 162, r: 16 },
      { x: 452, y: 226, r: 16 }
    ];

    attachController(canvas, function (ctx, w, h, t) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Focal bridge between donor HSC and progenitor
      ctx.strokeStyle = 'rgba(134,239,172,0.38)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(donor.x + donor.r, donor.y);
      ctx.lineTo(recipient.x - recipient.r, recipient.y);
      ctx.stroke();

      // Animated transferred organelle packets
      for (var k = 0; k < 3; k++) {
        var u = (t * 0.34 + k * 0.33) % 1;
        var px = (donor.x + donor.r + 6) + (recipient.x - recipient.r - donor.x - donor.r - 12) * u;
        var py = donor.y + Math.sin(u * Math.PI * 2 + k) * 4;
        ctx.fillStyle = k % 2 === 0 ? '#86efac' : '#e8834a';
        ctx.beginPath();
        ctx.ellipse(px, py, 5.5, 3, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Expansion rays from rejuvenated progenitor
      progenies.forEach(function (pr, idx) {
        ctx.strokeStyle = 'rgba(45,212,191,0.28)';
        ctx.setLineDash([3, 3]);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(recipient.x + recipient.r - 4, recipient.y);
        ctx.lineTo(pr.x - pr.r, pr.y);
        ctx.stroke();
        ctx.setLineDash([]);

        var scale = 1 + Math.sin(t * 1.8 + idx) * 0.06;
        ctx.fillStyle = '#0f2942';
        ctx.strokeStyle = '#2dd4bf';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, pr.r * scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });

      // Donor cell (HSC)
      ctx.fillStyle = '#0f2942';
      ctx.strokeStyle = '#e8834a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(donor.x, donor.y, donor.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(232,131,74,0.18)';
      ctx.beginPath();
      ctx.arc(donor.x, donor.y, 18, 0, Math.PI * 2);
      ctx.fill();

      // Recipient progenitor cell
      var glow = 1 + Math.sin(t * 2.1) * 0.05;
      ctx.strokeStyle = 'rgba(134,239,172,0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(recipient.x, recipient.y, (recipient.r + 10) * glow, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#0f2942';
      ctx.strokeStyle = '#86efac';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(recipient.x, recipient.y, recipient.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = 'rgba(134,239,172,0.16)';
      ctx.beginPath();
      ctx.arc(recipient.x, recipient.y, 22, 0, Math.PI * 2);
      ctx.fill();

      // Labels (100% English)
      ctx.fillStyle = '#ffffff';
      ctx.font = '600 10.5px "IBM Plex Mono", monospace';
      ctx.fillText('DONOR HSC', donor.x - 32, donor.y + 4);
      ctx.fillText('PROGENITOR', recipient.x - 34, recipient.y + 4);

      ctx.fillStyle = 'rgba(255,255,255,0.62)';
      ctx.font = '400 9.5px "IBM Plex Mono", monospace';
      ctx.fillText('Focal Interaction', 182, donor.y - 16);
      ctx.fillText('& Organelle Transfer', 176, donor.y + 24);
      ctx.fillText('REJUVENATION', 416, 68);
      ctx.fillText('& EXPANSION', 420, 81);

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('STEM CELL REMODELING & PROGENITOR REJUVENATION · SCHEMATIC', 20, h - 14);
    }, W, H);
  }

  /* ------------------------------------------------------------------------
     6. Pillar 05: Wet-to-Dry Reproducible Platform Feedback Loop
     ------------------------------------------------------------------------ */
  function initPlatformViz(canvas) {
    var W = 520, H = 330;
    var stages = [
      { n: '01', title: 'WET LAB', sub: 'Primary Models · FACS', x: 140, y: 102, color: '#2dd4bf' },
      { n: '02', title: 'OMICS DATA', sub: 'scRNA · Spatial · Bulk', x: 380, y: 102, color: '#7cb7e8' },
      { n: '03', title: 'AUDITED STATS', sub: 'Sensitivity · AI QA', x: 380, y: 230, color: '#e8834a' },
      { n: '04', title: 'PUBLICATION', sub: 'Figures · Re-Test', x: 140, y: 230, color: '#d8cbb5' }
    ];

    attachController(canvas, function (ctx, w, h, t) {
      ctx.fillStyle = '#0a1c30';
      ctx.fillRect(0, 0, w, h);

      // Loop path rectangle
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(140, 102, 240, 128);

      // Animated pulse around perimeter
      var perim = (t * 0.24) % 4;
      var seg = Math.floor(perim);
      var frac = perim - seg;
      var from = stages[seg];
      var to = stages[(seg + 1) % 4];
      var px = from.x + (to.x - from.x) * frac;
      var py = from.y + (to.y - from.y) * frac;

      ctx.fillStyle = '#2dd4bf';
      ctx.beginPath();
      ctx.arc(px, py, 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Stage boxes
      stages.forEach(function (st, idx) {
        var active = idx === seg;
        var bw = 166, bh = 68;
        ctx.fillStyle = active ? '#133252' : '#0f2942';
        ctx.strokeStyle = active ? st.color : 'rgba(255,255,255,0.22)';
        ctx.lineWidth = active ? 1.8 : 1;
        ctx.fillRect(st.x - bw / 2, st.y - bh / 2, bw, bh);
        ctx.strokeRect(st.x - bw / 2, st.y - bh / 2, bw, bh);

        ctx.fillStyle = st.color;
        ctx.font = '600 10px "IBM Plex Mono", monospace';
        ctx.fillText(st.n + ' / ' + st.title, st.x - bw / 2 + 14, st.y - 6);

        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.font = '400 11px Arial, sans-serif';
        ctx.fillText(st.sub, st.x - bw / 2 + 14, st.y + 15);
      });

      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillText('CLOSED-LOOP EXPERIMENTAL & COMPUTATIONAL WORKFLOW', 20, h - 14);
    }, W, H);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var map = {
      'viz-home': initHomeViz,
      'viz-generative': initGenerativeViz,
      'viz-neuro': initNeuroViz,
      'viz-multiorgan': initMultiOrganViz,
      'viz-stem': initStemViz,
      'viz-platform': initPlatformViz
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) map[id](el);
    });
  });
})();
