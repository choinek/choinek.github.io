/* @ds-bundle: {"format":4,"namespace":"WorkflowStudio","components":[{"name":"Button"},{"name":"SegmentedControl"},{"name":"RunStatus"},{"name":"ElementCard"},{"name":"WorkflowNode"},{"name":"Edge"},{"name":"OrchestratorHub"},{"name":"RunStep"},{"name":"Canvas"},{"name":"Menu"},{"name":"TableOfContents"},{"name":"ArticleHeader"},{"name":"Prose"},{"name":"Figure"},{"name":"AuthorBox"},{"name":"SocialLinks"},{"name":"SocialBox"},{"name":"Footer"},{"name":"Icon"}]} */
/* Icon path data: Lucide 0.460.0 (ISC License, https://lucide.dev), copied from the package. */
(function () {
  var React = window.React;
  var h = React.createElement;
  var ICONS = {"zap":[["path",{"d":"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"}]],"orbit":[["circle",{"cx":"12","cy":"12","r":"3"}],["circle",{"cx":"19","cy":"5","r":"2"}],["circle",{"cx":"5","cy":"19","r":"2"}],["path",{"d":"M10.4 21.9a10 10 0 0 0 9.941-15.416"}],["path",{"d":"M13.5 2.1a10 10 0 0 0-9.841 15.416"}]],"bot":[["path",{"d":"M12 8V4H8"}],["rect",{"width":"16","height":"12","x":"4","y":"8","rx":"2"}],["path",{"d":"M2 14h2"}],["path",{"d":"M20 14h2"}],["path",{"d":"M15 13v2"}],["path",{"d":"M9 13v2"}]],"plug":[["path",{"d":"M12 22v-5"}],["path",{"d":"M9 8V2"}],["path",{"d":"M15 8V2"}],["path",{"d":"M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"}]],"database":[["ellipse",{"cx":"12","cy":"5","rx":"9","ry":"3"}],["path",{"d":"M3 5V19A9 3 0 0 0 21 19V5"}],["path",{"d":"M3 12A9 3 0 0 0 21 12"}]],"shield-check":[["path",{"d":"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"}],["path",{"d":"m9 12 2 2 4-4"}]],"bell-ring":[["path",{"d":"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"}],["path",{"d":"M10.3 21a1.94 1.94 0 0 0 3.4 0"}],["path",{"d":"M4 2C2.8 3.7 2 5.7 2 8"}],["path",{"d":"M22 8c0-2.3-.8-4.3-2-6"}]],"terminal":[["polyline",{"points":"4 17 10 11 4 5"}],["line",{"x1":"12","x2":"20","y1":"19","y2":"19"}]],"play":[["polygon",{"points":"6 3 20 12 6 21 6 3"}]],"pause":[["rect",{"x":"14","y":"4","width":"4","height":"16","rx":"1"}],["rect",{"x":"6","y":"4","width":"4","height":"16","rx":"1"}]],"step-forward":[["line",{"x1":"6","x2":"6","y1":"4","y2":"20"}],["polygon",{"points":"10,4 20,12 10,20"}]],"rotate-ccw":[["path",{"d":"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{"d":"M3 3v5h5"}]],"repeat":[["path",{"d":"m17 2 4 4-4 4"}],["path",{"d":"M3 11v-1a4 4 0 0 1 4-4h14"}],["path",{"d":"m7 22-4-4 4-4"}],["path",{"d":"M21 13v1a4 4 0 0 1-4 4H3"}]],"hand":[["path",{"d":"M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"}],["path",{"d":"M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"}],["path",{"d":"M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"}],["path",{"d":"M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"}]],"focus":[["circle",{"cx":"12","cy":"12","r":"3"}],["path",{"d":"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{"d":"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{"d":"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{"d":"M7 21H5a2 2 0 0 1-2-2v-2"}]],"undo-2":[["path",{"d":"M9 14 4 9l5-5"}],["path",{"d":"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]],"download":[["path",{"d":"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["polyline",{"points":"7 10 12 15 17 10"}],["line",{"x1":"12","x2":"12","y1":"15","y2":"3"}]],"circle-dot":[["circle",{"cx":"12","cy":"12","r":"10"}],["circle",{"cx":"12","cy":"12","r":"1"}]],"arrow-right":[["path",{"d":"M5 12h14"}],["path",{"d":"m12 5 7 7-7 7"}]],"check":[["path",{"d":"M20 6 9 17l-5-5"}]],"chevrons-up-down":[["path",{"d":"m7 15 5 5 5-5"}],["path",{"d":"m7 9 5-5 5 5"}]],"plus":[["path",{"d":"M5 12h14"}],["path",{"d":"M12 5v14"}]],"minus":[["path",{"d":"M5 12h14"}]],"maximize":[["path",{"d":"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{"d":"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{"d":"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{"d":"M16 21h3a2 2 0 0 0 2-2v-3"}]],"workflow":[["rect",{"width":"8","height":"8","x":"3","y":"3","rx":"2"}],["path",{"d":"M7 11v4a2 2 0 0 0 2 2h4"}],["rect",{"width":"8","height":"8","x":"13","y":"13","rx":"2"}]],"twitter":[["path",{"d":"M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"}]],"facebook":[["path",{"d":"M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"}]],"instagram":[["rect",{"width":"20","height":"20","x":"2","y":"2","rx":"5","ry":"5"}],["path",{"d":"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"}],["line",{"x1":"17.5","x2":"17.51","y1":"6.5","y2":"6.5"}]],"linkedin":[["path",{"d":"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"}],["rect",{"width":"4","height":"12","x":"2","y":"9"}],["circle",{"cx":"4","cy":"4","r":"2"}]],"youtube":[["path",{"d":"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"}],["path",{"d":"m10 15 5-3-5-3z"}]],"github":[["path",{"d":"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"}],["path",{"d":"M9 18c-4.51 2-5-2-7-2"}]],"rss":[["path",{"d":"M4 11a9 9 0 0 1 9 9"}],["path",{"d":"M4 4a16 16 0 0 1 16 16"}],["circle",{"cx":"5","cy":"19","r":"1"}]],"mail":[["rect",{"width":"20","height":"16","x":"2","y":"4","rx":"2"}],["path",{"d":"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"}]],"link":[["path",{"d":"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"}],["path",{"d":"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"}]],"share-2":[["circle",{"cx":"18","cy":"5","r":"3"}],["circle",{"cx":"6","cy":"12","r":"3"}],["circle",{"cx":"18","cy":"19","r":"3"}],["line",{"x1":"8.59","x2":"15.42","y1":"13.51","y2":"17.49"}],["line",{"x1":"15.41","x2":"8.59","y1":"6.51","y2":"10.49"}]],"menu":[["line",{"x1":"4","x2":"20","y1":"12","y2":"12"}],["line",{"x1":"4","x2":"20","y1":"6","y2":"6"}],["line",{"x1":"4","x2":"20","y1":"18","y2":"18"}]],"x":[["path",{"d":"M18 6 6 18"}],["path",{"d":"m6 6 12 12"}]],"chevron-right":[["path",{"d":"m9 18 6-6-6-6"}]],"image":[["rect",{"width":"18","height":"18","x":"3","y":"3","rx":"2","ry":"2"}],["circle",{"cx":"9","cy":"9","r":"2"}],["path",{"d":"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"}]],"clock":[["circle",{"cx":"12","cy":"12","r":"10"}],["polyline",{"points":"12 6 12 12 16 14"}]],"calendar":[["path",{"d":"M8 2v4"}],["path",{"d":"M16 2v4"}],["rect",{"width":"18","height":"18","x":"3","y":"4","rx":"2"}],["path",{"d":"M3 10h18"}]],"quote":[["path",{"d":"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}],["path",{"d":"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z"}]],"external-link":[["path",{"d":"M15 3h6v6"}],["path",{"d":"M10 14 21 3"}],["path",{"d":"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}]],"message-circle":[["path",{"d":"M7.9 20A9 9 0 1 0 4 16.1L2 22Z"}]],"heart":[["path",{"d":"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"}]],"search":[["circle",{"cx":"11","cy":"11","r":"8"}],["path",{"d":"m21 21-4.3-4.3"}]]};

  function cx() {
    var out = [];
    for (var i = 0; i < arguments.length; i++) if (arguments[i]) out.push(arguments[i]);
    return out.join(' ');
  }
  function omit(props, keys) {
    var out = {};
    for (var k in props) if (keys.indexOf(k) < 0) out[k] = props[k];
    return out;
  }

  function Icon(p) {
    var node = ICONS[p.name];
    if (!node) return null;
    var size = p.size || 16;
    return h('svg', {
      xmlns: 'http://www.w3.org/2000/svg', width: size, height: size, x: p.x, y: p.y,
      viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
      strokeWidth: p.strokeWidth || 2, strokeLinecap: 'round', strokeLinejoin: 'round',
      className: cx('ws-icon', p.className), 'aria-hidden': true
    }, node.map(function (c, i) { return h(c[0], Object.assign({}, c[1], { key: i })); }));
  }
  function asIcon(icon, size) {
    return typeof icon === 'string' ? h(Icon, { name: icon, size: size }) : icon || null;
  }

  function Button(p) {
    var variant = p.variant || 'secondary';
    var rest = omit(p, ['variant', 'icon', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('ws-btn', 'label', 'ws-btn-' + variant, p.children == null && 'ws-btn-icon', p.className)
    }), asIcon(p.icon, 18), p.children);
  }

  function SegmentedControl(p) {
    var tone = p.tone || 'neutral';
    return h('div', { role: 'group', 'aria-label': p['aria-label'], className: cx('ws-seg', 'ws-seg-' + tone, p.mono && 'ws-seg-mono', p.className) },
      (p.options || []).map(function (o) {
        return h('button', {
          key: o.value, type: 'button', 'aria-pressed': o.value === p.value,
          className: cx('ws-seg-item', p.mono ? 'mono' : 'label'),
          onClick: function () { if (p.onChange) p.onChange(o.value); }
        }, asIcon(o.icon, 16), o.label);
      }));
  }

  function RunStatus(p) {
    var total = p.total || 0, done = Math.min(p.done || 0, total);
    var r = 17, c = 2 * Math.PI * r, frac = total ? done / total : 0;
    return h('div', { className: cx('ws-status', p.className) },
      h('div', { className: 'ws-status-ring' },
        h('svg', { width: 40, height: 40, viewBox: '0 0 40 40', 'aria-hidden': true },
          h('circle', { className: 'ws-status-track', cx: 20, cy: 20, r: r, strokeWidth: 3 }),
          h('circle', { className: cx('ws-status-arc', frac >= 1 && 'is-done'), cx: 20, cy: 20, r: r, strokeWidth: 3, strokeDasharray: (c * frac) + ' ' + c })),
        h('span', { className: 'ws-status-count' }, done + '/' + total)),
      h('div', { className: 'ws-status-text' },
        h('div', { className: 'label' }, p.label),
        p.sub != null && h('div', { className: 'ws-status-sub mono' }, p.sub)));
  }

  function ElementCard(p) {
    var rest = omit(p, ['icon', 'title', 'description', 'className']);
    return h('button', Object.assign({ type: 'button' }, rest, { className: cx('ws-el', p.className) }),
      h('span', { className: 'ws-el-tile' }, asIcon(p.icon, 18)),
      h('span', { className: 'ws-el-text' },
        h('span', { className: 'label' }, p.title),
        p.description != null && h('span', { className: 'ws-el-desc body' }, p.description)));
  }

  function WorkflowNode(p) {
    var state = p.state || 'idle';
    var progress = state === 'done' ? 1 : state === 'running' ? (p.progress == null ? 0.6 : p.progress) : 0;
    return h('div', { className: cx('ws-node', 'is-' + state, p.selected && 'is-selected', p.className), style: p.style },
      h('div', { className: 'ws-node-head' },
        h('span', { className: 'ws-node-tile' }, asIcon(p.icon, 16)),
        h('span', { className: 'ws-node-names' },
          h('span', { className: 'node-title' }, p.title),
          p.kind != null && h('span', { className: 'ws-node-kind overline' }, p.kind)),
        state === 'done' && h('span', { className: 'ws-node-check', role: 'img', 'aria-label': 'Done' }, h(Icon, { name: 'check', size: 12, strokeWidth: 3 }))),
      p.detail != null && h('div', { className: 'ws-node-chip mono-sm' }, p.detail),
      h('div', { className: 'ws-node-bar' }, h('i', { style: { width: (progress * 100) + '%' } })));
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function Edge(p) {
    var id = React.useId().replace(/[^a-zA-Z0-9]/g, '');
    var state = p.state || 'idle', axis = p.axis || 'x';
    var x1 = p.from[0], y1 = p.from[1], x2 = p.to[0], y2 = p.to[1];
    var c1, c2, dir;
    if (axis === 'y') { var my = (y1 + y2) / 2; c1 = [x1, my]; c2 = [x2, my]; dir = [0, y2 >= y1 ? 1 : -1]; }
    else if (axis === 'yx') { c1 = [x1, lerp(y1, y2, 0.85)]; c2 = [lerp(x1, x2, 0.4), y2]; dir = [x2 >= x1 ? 1 : -1, 0]; }
    else if (axis === 'xy') { c1 = [lerp(x1, x2, 0.85), y1]; c2 = [x2, lerp(y1, y2, 0.4)]; dir = [0, y2 >= y1 ? 1 : -1]; }
    else { var mx = (x1 + x2) / 2; c1 = [mx, y1]; c2 = [mx, y2]; dir = [x2 >= x1 ? 1 : -1, 0]; }
    function at(t) {
      var u = 1 - t;
      return [u * u * u * x1 + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * x2,
              u * u * u * y1 + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * y2];
    }
    var tipX = x2, tipY = y2, bx = x2 - dir[0] * 7, by = y2 - dir[1] * 7;
    var head = tipX + ',' + tipY + ' ' + (bx - dir[1] * 4) + ',' + (by - dir[0] * 4) + ' ' + (bx + dir[1] * 4) + ',' + (by + dir[0] * 4);
    var d = 'M' + x1 + ' ' + y1 + ' C' + c1[0] + ' ' + c1[1] + ' ' + c2[0] + ' ' + c2[1] + ' ' + bx + ' ' + by;
    var packet = state === 'active' ? at(p.progress == null ? 0.82 : p.progress) : null;
    var mid = at(p.labelAt == null ? 0.5 : p.labelAt);
    var w = p.width || Math.max(x1, x2) + 16, ht = p.height || Math.max(y1, y2) + 16;
    return h('span', { className: cx('ws-edge', 'is-' + state, p.className), style: Object.assign({ width: w, height: ht }, p.style) },
      h('svg', { width: w, height: ht, viewBox: '0 0 ' + w + ' ' + ht, 'aria-hidden': true },
        h('defs', null,
          h('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: x1, y1: y1, x2: x2, y2: y2 },
            h('stop', { offset: 0, className: 'ws-edge-a' }),
            h('stop', { offset: 1, className: 'ws-edge-b' }))),
        h('path', { d: d, stroke: 'url(#' + id + ')' }),
        h('polygon', { className: 'ws-edge-head', points: head }),
        packet && h('circle', { className: 'ws-edge-packet', cx: packet[0], cy: packet[1], r: 5 })),
      p.label != null && h('span', { className: 'ws-edge-pill mono-sm', style: { left: mid[0], top: mid[1] } }, p.label));
  }

  function sector(cxy, r0, r1, a0, a1) {
    function pt(r, a) { var t = a * Math.PI / 180; return (cxy + r * Math.cos(t)).toFixed(2) + ' ' + (cxy + r * Math.sin(t)).toFixed(2); }
    return 'M' + pt(r1, a0) + ' A' + r1 + ' ' + r1 + ' 0 0 1 ' + pt(r1, a1) + ' L' + pt(r0, a1) + ' A' + r0 + ' ' + r0 + ' 0 0 0 ' + pt(r0, a0) + ' Z';
  }
  function OrchestratorHub(p) {
    var segs = p.segments || [], n = segs.length || 1, step = 360 / n, C = 110;
    var total = p.total || 0, done = Math.min(p.done || 0, total), size = p.size || 220;
    var pct = total ? 100 * done / total : 0;
    return h('svg', {
      className: cx('ws-hub', done > 0 && 'is-live', p.className), style: p.style, width: size, height: size, viewBox: '0 0 220 220',
      role: 'img', 'aria-label': (p.label || 'Orchestrator') + ', ' + done + ' of ' + total + ' steps'
    },
      h('circle', { className: 'ws-hub-dots', cx: C, cy: C, r: 99 }),
      segs.map(function (s, i) {
        var a0 = -90 + i * step + 1.5, a1 = -90 + (i + 1) * step - 1.5, am = (a0 + a1) / 2 * Math.PI / 180;
        var st = s.state || 'idle';
        return h('g', { key: i, className: 'ws-hub-seg is-' + st },
          h('path', { d: sector(C, 62, 94, a0, a1) }),
          h(Icon, { name: s.icon, size: 14, x: C + 78 * Math.cos(am) - 7, y: C + 78 * Math.sin(am) - 7 }));
      }),
      pct > 0 && h('circle', { className: 'ws-hub-arc', cx: C, cy: C, r: 104, pathLength: 100, strokeDasharray: pct + ' 100', transform: 'rotate(-90 ' + C + ' ' + C + ')' }),
      h('circle', { className: 'ws-hub-core', cx: C, cy: C, r: 58 }),
      h('circle', { className: 'ws-hub-logo', cx: C, cy: 94, r: 14 }),
      h('g', { className: 'ws-hub-logo-ico' }, h(Icon, { name: p.icon || 'orbit', size: 16, x: C - 8, y: 86 })),
      h('text', { className: 'ws-hub-label', x: C, y: 126 }, p.label || 'Orchestrator'),
      h('text', { className: 'ws-hub-count', x: C, y: 141 }, done + '/' + total + ' steps'));
  }

  function RunStep(p) {
    var state = p.state || 'pending', kind = p.kind || 'execute';
    return h('div', { className: cx('ws-step', 'is-' + state, p.className), 'aria-current': state === 'running' ? 'step' : undefined },
      h('span', { className: 'ws-step-num' }, p.index),
      h('div', { className: 'ws-step-body' },
        h('div', { className: 'ws-step-verb mono' }, h(Icon, { name: kind === 'request' ? 'arrow-right' : 'circle-dot', size: 14 }), kind),
        h('div', { className: 'ws-step-title mono' }, p.children)));
  }

  function Canvas(p) {
    return h('div', { className: cx('ws-canvas', p.className), style: p.style }, p.children);
  }

  /* ---------- Content components ---------- */
  var NETWORKS = { twitter: 'Twitter', facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube', github: 'GitHub', rss: 'RSS', mail: 'Email', link: 'Copy link' };

  function Menu(p) {
    return h('header', { className: cx('ws-menu', p.className) },
      h('a', { className: 'ws-menu-brand heading', href: p.href || '#' },
        h('span', { className: 'ws-menu-logo' }, asIcon(p.icon || 'workflow', 16)), p.brand),
      h('nav', { className: 'ws-menu-nav', 'aria-label': p['aria-label'] || 'Main' },
        (p.items || []).map(function (it, i) {
          return h('a', { key: i, href: it.href || '#', className: 'ws-menu-link label', 'aria-current': it.current ? 'page' : undefined }, it.label);
        })),
      p.children != null && h('div', { className: 'ws-menu-actions' }, p.children));
  }

  function TableOfContents(p) {
    return h('nav', { className: cx('ws-toc', p.className), 'aria-label': p.title || 'On this page' },
      h('div', { className: 'ws-toc-title overline' }, p.title || 'On this page'),
      h('ol', { className: 'ws-toc-list' }, (p.items || []).map(function (it, i) {
        return h('li', { key: i }, h('a', {
          href: it.href || '#', className: cx('ws-toc-link body', (it.level || 2) > 2 && 'is-sub'),
          'aria-current': it.current ? 'location' : undefined
        }, it.label));
      })));
  }

  function ArticleHeader(p) {
    var meta = [];
    if (p.author != null) meta.push(h('span', { key: 'a', className: 'ws-ahead-author' }, p.author));
    if (p.date != null) meta.push(h('span', { key: 'd' }, h(Icon, { name: 'calendar', size: 14 }), p.date));
    if (p.readTime != null) meta.push(h('span', { key: 'r' }, h(Icon, { name: 'clock', size: 14 }), p.readTime));
    return h('header', { className: cx('ws-ahead', p.className) },
      p.kicker != null && h('div', { className: 'ws-ahead-kicker mono' }, p.kicker),
      h('h1', { className: 'ws-ahead-title article-title' }, p.title),
      p.lead != null && h('p', { className: 'ws-ahead-lead article-lead' }, p.lead),
      meta.length > 0 && h('div', { className: 'ws-ahead-meta body' }, meta));
  }

  function Prose(p) {
    return h('div', { className: cx('ws-prose', p.className), style: p.style }, p.children);
  }

  function Figure(p) {
    return h('figure', { className: cx('ws-figure', p.className), style: p.style },
      h('div', { className: 'ws-figure-media', style: { aspectRatio: p.ratio || '16 / 9' } },
        p.src ? h('img', { src: p.src, alt: p.alt || '' })
          : p.children != null ? p.children
          : h('div', { className: 'ws-figure-empty body', role: 'img', 'aria-label': p.alt || 'Image placeholder' }, h(Icon, { name: 'image', size: 24 }), p.placeholder || 'Image')),
      p.caption != null && h('figcaption', { className: 'caption' }, p.caption));
  }

  function SocialLinks(p) {
    var labels = p.showLabels;
    return h('div', { className: cx('ws-social', p.className) },
      p.title != null && h('span', { className: 'ws-social-title body' }, p.title),
      h('ul', { className: 'ws-social-list' }, (p.items || []).map(function (it, i) {
        var name = it.label || NETWORKS[it.network] || it.network;
        return h('li', { key: i }, h('a', {
          href: it.href || '#', className: cx('ws-social-link label', labels && 'has-label'),
          'aria-label': labels ? undefined : name, title: labels ? undefined : name,
          target: it.external === false ? undefined : '_blank', rel: 'noopener noreferrer'
        }, h(Icon, { name: it.icon || it.network, size: 16 }), labels && name));
      })));
  }

  function AuthorBox(p) {
    var initials = String(p.name || '').split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join('').toUpperCase();
    return h('aside', { className: cx('ws-author', p.className), 'aria-label': 'About the author' },
      h('div', { className: 'ws-author-avatar heading' }, p.avatar ? h('img', { src: p.avatar, alt: '' }) : initials),
      h('div', { className: 'ws-author-body' },
        h('div', { className: 'label' }, p.name),
        p.role != null && h('div', { className: 'ws-author-role body' }, p.role),
        p.children != null && h('p', { className: 'ws-author-bio body' }, p.children),
        p.links && p.links.length > 0 && h(SocialLinks, { items: p.links })));
  }

  function SocialBox(p) {
    var name = NETWORKS[p.network] || p.network;
    return h('section', { className: cx('ws-sbox', p.className), style: p.style, 'aria-label': p.title || name },
      h('header', { className: 'ws-sbox-head' },
        h('span', { className: 'ws-sbox-tile' }, h(Icon, { name: p.icon || p.network || 'link', size: 18 })),
        h('div', { className: 'ws-sbox-names' },
          h('span', { className: 'label' }, p.title || name),
          p.handle != null && h('span', { className: 'ws-sbox-handle mono-sm' }, p.handle)),
        p.href && h('a', { className: 'ws-sbox-open', href: p.href, target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Open on ' + name }, h(Icon, { name: 'external-link', size: 16 }))),
      h('div', { className: 'ws-sbox-body' }, p.children),
      p.footer != null && h('footer', { className: 'ws-sbox-foot mono-sm' }, p.footer));
  }

  function Footer(p) {
    return h('footer', { className: cx('ws-footer', p.className) },
      h('div', { className: 'ws-footer-top' },
        h('div', { className: 'ws-footer-brand' },
          h('div', { className: 'heading' }, p.brand),
          p.tagline != null && h('p', { className: 'body' }, p.tagline)),
        (p.columns || []).map(function (col, i) {
          return h('nav', { key: i, className: 'ws-footer-col', 'aria-label': col.title },
            h('div', { className: 'ws-footer-coltitle overline' }, col.title),
            h('ul', null, (col.links || []).map(function (l, j) { return h('li', { key: j }, h('a', { href: l.href || '#', className: 'body' }, l.label)); })));
        })),
      h('div', { className: 'ws-footer-bottom' },
        h('span', { className: 'mono-sm' }, p.note),
        p.social && p.social.length > 0 && h(SocialLinks, { items: p.social })));
  }

  window.WorkflowStudio = Object.assign(window.WorkflowStudio || {}, {
    Button: Button, SegmentedControl: SegmentedControl, RunStatus: RunStatus, ElementCard: ElementCard,
    WorkflowNode: WorkflowNode, Edge: Edge, OrchestratorHub: OrchestratorHub, RunStep: RunStep, Canvas: Canvas, Menu: Menu, TableOfContents: TableOfContents, ArticleHeader: ArticleHeader,
    Prose: Prose, Figure: Figure, AuthorBox: AuthorBox, SocialLinks: SocialLinks, SocialBox: SocialBox, Footer: Footer, Icon: Icon
  });
})();
