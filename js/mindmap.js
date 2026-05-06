// ============================================================
// MINDMAP.JS — Rendu SVG interactif (disposition radiale)
// ============================================================

const MindMap = {

  /**
   * Rend la mindmap dans le conteneur SVG donné.
   * @param {string} svgId   - id de l'élément <svg>
   * @param {object} data    - { root, children: [{label, children:[{label,detail}]}] }
   * @param {string} color   - couleur principale du chapitre (hex)
   */
  render(svgId, data, color) {
    const svg = document.getElementById(svgId);
    if (!svg) return;

    // Nettoie
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    // Dimensions
    const W = 900, H = 680;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const cx = W / 2, cy = H / 2;

    const ns = 'http://www.w3.org/2000/svg';

    // ── Dégradé de fond ──
    const defs = document.createElementNS(ns, 'defs');
    const grad = document.createElementNS(ns, 'radialGradient');
    grad.setAttribute('id', 'mm-bg-grad');
    grad.innerHTML = `
      <stop offset="0%" stop-color="${color}" stop-opacity="0.04"/>
      <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
    `;
    defs.appendChild(grad);
    svg.appendChild(defs);

    const bgCircle = document.createElementNS(ns, 'circle');
    bgCircle.setAttribute('cx', cx); bgCircle.setAttribute('cy', cy);
    bgCircle.setAttribute('r', 380);
    bgCircle.setAttribute('fill', 'url(#mm-bg-grad)');
    svg.appendChild(bgCircle);

    const N = data.children.length;
    const R1 = 165;  // rayon niveau 1
    const R2 = 290;  // rayon niveau 2

    // ── Nœuds de niveau 1 + liens vers racine ──
    data.children.forEach((branch, i) => {
      const a1 = (2 * Math.PI * i / N) - Math.PI / 2;
      const bx = cx + R1 * Math.cos(a1);
      const by = cy + R1 * Math.sin(a1);

      // Lien racine → branche
      MindMap._drawLink(svg, cx, cy, bx, by, color, 0.35, 3, ns);

      // Sous-nœuds
      if (branch.children && branch.children.length) {
        const M = branch.children.length;
        branch.children.forEach((sub, j) => {
          // Étalement constant de ±30° (π/6) quelle que soit la taille
          const step = M <= 1 ? 0 : (Math.PI / 3) / Math.max(1, M - 1);
          const subAngle = a1 + step * (j - (M - 1) / 2);
          const sx = cx + R2 * Math.cos(subAngle);
          const sy = cy + R2 * Math.sin(subAngle);

          MindMap._drawLink(svg, bx, by, sx, sy, branch.color || color, 0.25, 1.5, ns);
          MindMap._drawSubNode(svg, sx, sy, sub.label, sub.detail, branch.color || color, ns);
        });
      }

      // Nœud branche (dessiné après les liens pour être au-dessus)
      MindMap._drawBranchNode(svg, bx, by, branch.label, branch.color || color, ns);
    });

    // ── Nœud racine (en dernier pour être au-dessus de tout) ──
    MindMap._drawRootNode(svg, cx, cy, data.root, color, ns);

    // ── Panneau d'info ──
    MindMap._initInfoPanel(svg, W, H, ns);
  },

  // ── Dessin d'un lien courbe ────────────────────────────────
  _drawLink(svg, x1, y1, x2, y2, color, opacity, width, ns) {
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    // Légère courbe
    const dx = -(y2 - y1) * 0.15;
    const dy =  (x2 - x1) * 0.15;
    const path = document.createElementNS(ns, 'path');
    path.setAttribute('d', `M ${x1} ${y1} Q ${mx + dx} ${my + dy} ${x2} ${y2}`);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', color);
    path.setAttribute('stroke-width', width);
    path.setAttribute('opacity', opacity);
    svg.appendChild(path);
  },

  // ── Nœud racine ───────────────────────────────────────────
  _drawRootNode(svg, x, y, label, color, ns) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'mm-root-node');
    g.setAttribute('transform', `translate(${x}, ${y})`);

    const circle = document.createElementNS(ns, 'circle');
    circle.setAttribute('r', 46);
    circle.setAttribute('fill', color);
    circle.setAttribute('filter', 'drop-shadow(0 4px 12px rgba(0,0,0,0.2))');
    g.appendChild(circle);

    const ring = document.createElementNS(ns, 'circle');
    ring.setAttribute('r', 52);
    ring.setAttribute('fill', 'none');
    ring.setAttribute('stroke', color);
    ring.setAttribute('stroke-width', 2);
    ring.setAttribute('opacity', '0.3');
    g.appendChild(ring);

    MindMap._addWrappedText(g, label, 0, 0, 'white', 13, 700, 80, ns);
    svg.appendChild(g);
  },

  // ── Nœud de branche (niveau 1) ────────────────────────────
  _drawBranchNode(svg, x, y, label, color, ns) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'mm-branch-node');
    g.setAttribute('transform', `translate(${x}, ${y})`);

    const w = Math.max(90, label.length * 7 + 24);
    const h = 32;
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', -w / 2); rect.setAttribute('y', -h / 2);
    rect.setAttribute('width', w);  rect.setAttribute('height', h);
    rect.setAttribute('rx', 16);
    rect.setAttribute('fill', color);
    rect.setAttribute('filter', 'drop-shadow(0 2px 6px rgba(0,0,0,0.15))');
    g.appendChild(rect);

    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.setAttribute('fill', 'white');
    txt.setAttribute('font-size', '11.5');
    txt.setAttribute('font-weight', '600');
    txt.setAttribute('font-family', 'system-ui, sans-serif');
    txt.textContent = label;
    g.appendChild(txt);
    svg.appendChild(g);
  },

  // ── Sous-nœud (niveau 2) cliquable ───────────────────────
  _drawSubNode(svg, x, y, label, detail, color, ns) {
    const g = document.createElementNS(ns, 'g');
    g.setAttribute('class', 'mm-sub-node');
    g.setAttribute('transform', `translate(${x}, ${y})`);
    g.style.cursor = 'pointer';

    const w = Math.max(76, label.length * 6.5 + 20);
    const h = 28;
    const rect = document.createElementNS(ns, 'rect');
    rect.setAttribute('x', -w / 2); rect.setAttribute('y', -h / 2);
    rect.setAttribute('width', w);  rect.setAttribute('height', h);
    rect.setAttribute('rx', 14);
    rect.setAttribute('fill', 'white');
    rect.setAttribute('stroke', color);
    rect.setAttribute('stroke-width', 1.5);
    rect.setAttribute('filter', 'drop-shadow(0 1px 4px rgba(0,0,0,0.08))');
    g.appendChild(rect);

    const txt = document.createElementNS(ns, 'text');
    txt.setAttribute('text-anchor', 'middle');
    txt.setAttribute('dominant-baseline', 'central');
    txt.setAttribute('fill', '#1e293b');
    txt.setAttribute('font-size', '10.5');
    txt.setAttribute('font-weight', '500');
    txt.setAttribute('font-family', 'system-ui, sans-serif');
    txt.textContent = label;
    g.appendChild(txt);

    // Indicateur "cliquable"
    const dot = document.createElementNS(ns, 'circle');
    dot.setAttribute('cx', w / 2 - 7);
    dot.setAttribute('cy', -h / 2 + 7);
    dot.setAttribute('r', 3);
    dot.setAttribute('fill', color);
    dot.setAttribute('opacity', '0.7');
    g.appendChild(dot);

    // Hover effect
    g.addEventListener('mouseenter', () => {
      rect.setAttribute('fill', color + '18');
      rect.setAttribute('stroke-width', '2');
    });
    g.addEventListener('mouseleave', () => {
      rect.setAttribute('fill', 'white');
      rect.setAttribute('stroke-width', '1.5');
    });

    // Click → panneau info
    if (detail) {
      g.addEventListener('click', (e) => {
        e.stopPropagation();
        MindMap._showInfo(svg, label, detail, color, x, y);
      });
    }

    svg.appendChild(g);
  },

  // ── Texte centré multiligne dans un cercle ─────────────────
  _addWrappedText(parent, text, x, y, fill, size, weight, maxW, ns) {
    const words = text.split(' ');
    const lines = [];
    let line = '';
    words.forEach(word => {
      const test = line ? line + ' ' + word : word;
      if (test.length * (size * 0.55) > maxW && line) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);

    const lineH = size * 1.3;
    const startY = y - (lines.length - 1) * lineH / 2;

    lines.forEach((l, i) => {
      const t = document.createElementNS(ns, 'text');
      t.setAttribute('x', x);
      t.setAttribute('y', startY + i * lineH);
      t.setAttribute('text-anchor', 'middle');
      t.setAttribute('dominant-baseline', 'central');
      t.setAttribute('fill', fill);
      t.setAttribute('font-size', size);
      t.setAttribute('font-weight', weight);
      t.setAttribute('font-family', 'system-ui, sans-serif');
      t.textContent = l;
      parent.appendChild(t);
    });
  },

  // ── Panneau d'information ─────────────────────────────────
  _initInfoPanel(svg, W, H, ns) {
    const panel = document.createElementNS(ns, 'g');
    panel.setAttribute('id', 'mm-info-panel');
    panel.style.display = 'none';
    panel.style.pointerEvents = 'all';

    // Fond semi-transparent
    const bg = document.createElementNS(ns, 'rect');
    bg.setAttribute('id', 'mm-info-bg');
    bg.setAttribute('rx', '12');
    bg.setAttribute('fill', '#1e293b');
    bg.setAttribute('opacity', '0.95');
    panel.appendChild(bg);

    // Texte titre
    const title = document.createElementNS(ns, 'text');
    title.setAttribute('id', 'mm-info-title');
    title.setAttribute('fill', 'white');
    title.setAttribute('font-size', '12');
    title.setAttribute('font-weight', '700');
    title.setAttribute('font-family', 'system-ui, sans-serif');
    panel.appendChild(title);

    // Texte formule
    const detail = document.createElementNS(ns, 'text');
    detail.setAttribute('id', 'mm-info-detail');
    detail.setAttribute('fill', '#94a3b8');
    detail.setAttribute('font-size', '11');
    detail.setAttribute('font-family', 'monospace, sans-serif');
    panel.appendChild(detail);

    // Bouton fermer
    const closeBtn = document.createElementNS(ns, 'text');
    closeBtn.setAttribute('id', 'mm-info-close');
    closeBtn.setAttribute('fill', '#94a3b8');
    closeBtn.setAttribute('font-size', '14');
    closeBtn.setAttribute('font-weight', '700');
    closeBtn.setAttribute('font-family', 'system-ui, sans-serif');
    closeBtn.setAttribute('cursor', 'pointer');
    closeBtn.textContent = '×';
    closeBtn.addEventListener('click', () => { panel.style.display = 'none'; });
    panel.appendChild(closeBtn);

    // Fermer en cliquant sur le fond SVG
    svg.addEventListener('click', () => { panel.style.display = 'none'; });

    svg.appendChild(panel);
  },

  _showInfo(svg, label, detail, color, nodeX, nodeY) {
    const panel = document.getElementById('mm-info-panel') ||
                  svg.querySelector('#mm-info-panel');
    if (!panel) return;

    const PW = 260, PH = 80;
    const vb = svg.getAttribute('viewBox').split(' ');
    const W = parseFloat(vb[2]), H = parseFloat(vb[3]);

    // Position : essaie de rester dans le SVG
    let px = nodeX - PW / 2;
    let py = nodeY + 26;
    if (px < 8) px = 8;
    if (px + PW > W - 8) px = W - PW - 8;
    if (py + PH > H - 8) py = nodeY - PH - 26;

    const bg = panel.querySelector('#mm-info-bg') ||
               panel.getElementById('mm-info-bg');
    if (bg) {
      bg.setAttribute('x', px); bg.setAttribute('y', py);
      bg.setAttribute('width', PW); bg.setAttribute('height', PH);
      bg.setAttribute('stroke', color);
      bg.setAttribute('stroke-width', '1.5');
    }

    const titleEl = panel.querySelector('#mm-info-title') ||
                    panel.getElementById('mm-info-title');
    if (titleEl) {
      titleEl.setAttribute('x', px + 14);
      titleEl.setAttribute('y', py + 22);
      titleEl.textContent = label;
      titleEl.setAttribute('fill', color);
    }

    // Affiche le détail sur plusieurs lignes si nécessaire
    const detailEl = panel.querySelector('#mm-info-detail') ||
                     panel.getElementById('mm-info-detail');
    if (detailEl) {
      // Supprime les anciens tspan
      while (detailEl.firstChild) detailEl.removeChild(detailEl.firstChild);
      detailEl.setAttribute('x', px + 14);
      detailEl.setAttribute('y', py + 40);

      const parts = detail.split('|').map(s => s.trim());
      parts.forEach((part, i) => {
        const ts = document.createElementNS('http://www.w3.org/2000/svg', 'tspan');
        ts.setAttribute('x', px + 14);
        ts.setAttribute('dy', i === 0 ? '0' : '14');
        ts.textContent = part;
        detailEl.appendChild(ts);
      });
    }

    const closeEl = panel.querySelector('#mm-info-close') ||
                    panel.getElementById('mm-info-close');
    if (closeEl) {
      closeEl.setAttribute('x', px + PW - 20);
      closeEl.setAttribute('y', py + 18);
    }

    panel.style.display = 'block';
  },
};
