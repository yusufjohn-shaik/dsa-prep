// Shared lightweight Canvas2D helpers for DSA no-voice algorithm animations (1920x1080).
(function () {
  const W = 1920;
  const H = 1080;

  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (t, start, end) => clamp((t - start) / Math.max(0.0001, end - start));
  const easeOut = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeInOut = (x) => {
    const p = clamp(x);
    return p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
  };
  const easeBack = (x) => {
    const p = clamp(x);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2);
  };

  function setupCanvas() {
    const c = document.getElementById('stage');
    c.width = W;
    c.height = H;
    return c.getContext('2d');
  }

  function roundRect(ctx, x, y, w, h, r = 12) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  function drawBg(ctx, palette) {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, palette.bg0);
    g.addColorStop(1, palette.bg1);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Subtle radial ambient glow
    const r = ctx.createRadialGradient(W * 0.5, H * 0.35, 80, W * 0.5, H * 0.35, 920);
    r.addColorStop(0, palette.glow || 'rgba(56,189,248,0.10)');
    r.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = r;
    ctx.fillRect(0, 0, W, H);

    // Faint architectural grid
    ctx.save();
    ctx.strokeStyle = palette.grid || 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    const step = 64;
    for (let x = 0; x <= W; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawHeader(ctx, { lc, title, tag, lang, accent, muted = '#94a3b8' }) {
    ctx.save();
    // Pill badge
    roundRect(ctx, 64, 42, 130, 42, 21);
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = accent;
    ctx.font = '700 20px "Adwaita Sans", "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`LC ${lc}`, 129, 64);

    // Title
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 36px "Adwaita Sans", "Inter", sans-serif';
    ctx.fillText(title, 214, 64);

    // Right-side tags
    ctx.textAlign = 'right';
    ctx.fillStyle = muted;
    ctx.font = '600 20px "Adwaita Mono", "Source Code Pro", monospace';
    ctx.fillText(`${tag}  •  ${lang}  •  NO VOICE`, W - 64, 64);

    // Subtle divider line
    ctx.strokeStyle = 'rgba(255,255,255,0.09)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, 102);
    ctx.lineTo(W - 64, 102);
    ctx.stroke();
    ctx.restore();
  }

  function drawCaption(ctx, text, accent = '#38bdf8', alpha = 1) {
    if (!text || alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.font = '700 30px "Adwaita Sans", "Inter", sans-serif';
    const tw = ctx.measureText(text).width;
    const pw = Math.min(W - 160, tw + 72);
    const px = (W - pw) / 2;
    const py = 122;
    roundRect(ctx, px, py, pw, 62, 31);
    ctx.fillStyle = 'rgba(15,23,42,0.88)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#f1f5f9';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, W / 2, py + 32);
    ctx.restore();
  }

  function drawCodePanel(ctx, x, y, w, h, lines, activeLine = -1, accent = '#38bdf8', title = 'YOUR SOLUTION') {
    ctx.save();
    roundRect(ctx, x, y, w, h, 18);
    ctx.fillStyle = 'rgba(9,13,24,0.92)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Header strip
    ctx.fillStyle = 'rgba(255,255,255,0.04)';
    roundRect(ctx, x + 2, y + 2, w - 4, 38, 16);
    ctx.fill();
    ctx.fillStyle = accent;
    ctx.font = '700 15px "Adwaita Mono", "Source Code Pro", monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, x + 22, y + 22);

    const startY = y + 58;
    const lineH = Math.min(30, (h - 72) / Math.max(1, lines.length));
    ctx.font = `500 ${Math.min(18, Math.max(13, lineH * 0.68))}px "Adwaita Mono", "Source Code Pro", monospace`;

    lines.forEach((ln, idx) => {
      const ly = startY + idx * lineH;
      if (idx === activeLine) {
        roundRect(ctx, x + 10, ly - lineH * 0.44, w - 20, lineH * 0.88, 6);
        ctx.fillStyle = hexAlpha(accent, 0.20);
        ctx.fill();
        ctx.fillStyle = accent;
        ctx.fillRect(x + 10, ly - lineH * 0.42, 4, lineH * 0.84);
      }
      ctx.fillStyle = idx === activeLine ? '#f8fafc' : 'rgba(203,213,225,0.72)';
      ctx.textAlign = 'left';
      ctx.fillText(ln, x + 24, ly);
    });
    ctx.restore();
  }

  function drawProgress(ctx, t, duration, accent = '#38bdf8') {
    const p = clamp(t / duration);
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fillRect(0, H - 6, W, 6);
    ctx.fillStyle = accent;
    ctx.fillRect(0, H - 6, W * p, 6);
    ctx.restore();
  }

  function drawOutroBadge(ctx, alpha, { title, subtitle, time, space, accent }) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.globalAlpha = clamp(alpha);
    ctx.fillStyle = 'rgba(2,6,23,0.76)';
    ctx.fillRect(0, 0, W, H);

    const bw = 980;
    const bh = 320;
    const bx = (W - bw) / 2;
    const by = (H - bh) / 2;
    roundRect(ctx, bx, by, bw, bh, 28);
    ctx.fillStyle = 'rgba(15,23,42,0.96)';
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = accent;
    ctx.font = '700 22px "Adwaita Mono", "Source Code Pro", monospace';
    ctx.fillText('SOLVED  •  COMPLEXITY', W / 2, by + 62);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 50px "Adwaita Sans", "Inter", sans-serif';
    ctx.fillText(title, W / 2, by + 132);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 26px "Adwaita Sans", "Inter", sans-serif';
    ctx.fillText(subtitle, W / 2, by + 190);

    // Time & Space pills
    drawPill(ctx, W / 2 - 220, by + 258, 360, 56, `TIME: ${time}`, accent);
    drawPill(ctx, W / 2 + 220, by + 258, 360, 56, `SPACE: ${space}`, '#94a3b8');
    ctx.restore();
  }

  function drawPill(ctx, cx, cy, w, h, label, accent) {
    ctx.save();
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, h / 2);
    ctx.fillStyle = hexAlpha(accent, 0.14);
    ctx.fill();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 24px "Adwaita Mono", "Source Code Pro", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + 1);
    ctx.restore();
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, lw = 3, head = 12) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - head * Math.cos(angle - Math.PI / 6), y2 - head * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - head * Math.cos(angle + Math.PI / 6), y2 - head * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function hexAlpha(hex, a) {
    if (!hex.startsWith('#') || (hex.length !== 7 && hex.length !== 4)) return hex;
    let h = hex.slice(1);
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${a})`;
  }

  window.Kit = {
    W,
    H,
    clamp,
    lerp,
    seg,
    easeOut,
    easeInOut,
    easeBack,
    setupCanvas,
    roundRect,
    drawBg,
    drawHeader,
    drawCaption,
    drawCodePanel,
    drawProgress,
    drawOutroBadge,
    drawPill,
    drawArrow,
    hexAlpha,
  };
})();
