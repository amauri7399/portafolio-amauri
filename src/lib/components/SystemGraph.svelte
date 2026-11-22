<script>
  // Grafo de conocimiento de AuraLoop: cada punto es un archivo real del repo, cada línea es un
  // archivo que menciona a otro. Datos generados por scripts/grafo_auraloop.py (layout de fuerzas
  // precalculado), pintados en canvas con deriva suave, pulsos que viajan por las conexiones y
  // resaltado del módulo bajo el puntero.
  import { onMount } from 'svelte';
  import { app } from '../store.svelte.js';
  import data from '../data/auraloop-graph.json';

  let wrap = $state();
  let canvas = $state();
  let hoverMod = $state(-1);

  const nf = (n) => n.toLocaleString(app.lang === 'es' ? 'es-MX' : 'en-US');
  const s = data.stats;

  const copy = {
    es: {
      eyebrow: 'Mapa del sistema',
      title: 'AuraLoop por dentro',
      intro:
        'Cada punto es un archivo real del repositorio y cada línea es un archivo que usa a otro. Lo generé leyendo el código: la app Android, el motor 4D, el worker con GPU, la nube, el panel y el sitio. Pasa el cursor por encima para aislar un módulo.',
      files: 'archivos',
      lines: 'líneas',
      links: 'conexiones',
      mods: 'módulos',
      lin: 'lín',
      foot: 'Generado desde el código · no es una ilustración',
      aria: `Grafo del código de AuraLoop: ${s.files} archivos, ${s.lines} líneas y ${s.links} conexiones entre ${s.modules} módulos.`
    },
    en: {
      eyebrow: 'System map',
      title: 'AuraLoop inside',
      intro:
        'Every dot is a real file in the repository and every line is a file that uses another. I generated it by reading the code: the Android app, the 4D engine, the GPU worker, the cloud, the dashboard and the website. Hover to isolate a module.',
      files: 'files',
      lines: 'lines',
      links: 'connections',
      mods: 'modules',
      lin: 'ln',
      foot: 'Generated from code · not an illustration',
      aria: `Code graph of AuraLoop: ${s.files} files, ${s.lines} lines and ${s.links} connections across ${s.modules} modules.`
    }
  };
  const c = $derived(copy[app.lang]);

  onMount(() => {
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const N = data.nodes.length;
    const modOf = data.nodes.map((n) => n[2]);
    const size = data.nodes.map((n) => 0.7 + Math.min(2.4, Math.sqrt(n[3]) / 22));
    const phase = data.nodes.map((_, i) => (i * 2.399) % (Math.PI * 2));
    const crossEdge = data.edges.map(([a, b]) => modOf[a] !== modOf[b]);
    // módulos grandes primero, para decidir qué etiquetas caben en pantallas chicas
    const order = data.modules.map((m, i) => i).sort((a, b) => data.modules[b].lines - data.modules[a].lines);

    let W = 0, H = 0, dpr = 1, pad = 0;
    const px = new Float32Array(N), py = new Float32Array(N);
    let pulses = [];
    let raf = 0, visible = true, t0 = performance.now();

    function resize() {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      pad = Math.max(28, Math.min(W, H) * 0.08);
      if (reduce) draw(0);
    }
    const X = (x) => pad + x * (W - pad * 2);
    const Y = (y) => pad * 1.15 + y * (H - pad * 2.2);

    function spawn() {
      const e = (Math.random() * data.edges.length) | 0;
      pulses.push({ e, t: 0, v: 0.004 + Math.random() * 0.006, back: Math.random() < 0.5 });
    }

    function draw(ms) {
      const t = ms / 1000;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = '#05050a';
      ctx.fillRect(0, 0, W, H);

      const amp = reduce ? 0 : 2.2;
      for (let i = 0; i < N; i++) {
        const n = data.nodes[i];
        px[i] = X(n[0]) + Math.sin(t * 0.5 + phase[i]) * amp;
        py[i] = Y(n[1]) + Math.cos(t * 0.43 + phase[i] * 1.3) * amp;
      }
      const hm = hoverMod;
      const dim = hm >= 0;

      // hilos de cada archivo a su módulo
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(255,255,255,0.035)';
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const m = data.modules[modOf[i]];
        ctx.moveTo(px[i], py[i]);
        ctx.lineTo(X(m.p[0]), Y(m.p[1]));
      }
      ctx.stroke();

      // conexiones reales
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (let k = 0; k < data.edges.length; k++) {
          if (crossEdge[k] !== (pass === 1)) continue;
          const [a, b] = data.edges[k];
          if (dim && modOf[a] !== hm && modOf[b] !== hm) continue;
          ctx.moveTo(px[a], py[a]);
          ctx.lineTo(px[b], py[b]);
        }
        ctx.strokeStyle = pass === 0
          ? `rgba(220,220,255,${dim ? 0.22 : 0.06})`
          : `rgba(236,72,128,${dim ? 0.4 : 0.075})`;
        ctx.lineWidth = dim ? 0.8 : 0.6;
        ctx.stroke();
      }

      // ejes al centro
      const hx = X(data.hub[0]), hy = Y(data.hub[1]);
      ctx.strokeStyle = 'rgba(255,255,255,0.10)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      for (const m of data.modules) { ctx.moveTo(hx, hy); ctx.lineTo(X(m.p[0]), Y(m.p[1])); }
      ctx.stroke();

      // pulsos viajando
      if (!reduce) {
        if (pulses.length < 46 && Math.random() < 0.5) spawn();
        pulses = pulses.filter((p) => (p.t += p.v) < 1);
        for (const p of pulses) {
          const [a0, b0] = data.edges[p.e];
          const a = p.back ? b0 : a0, b = p.back ? a0 : b0;
          if (dim && modOf[a] !== hm && modOf[b] !== hm) continue;
          const x = px[a] + (px[b] - px[a]) * p.t, y = py[a] + (py[b] - py[a]) * p.t;
          const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
          g.addColorStop(0, crossEdge[p.e] ? 'rgba(255,120,170,0.95)' : 'rgba(255,255,255,0.9)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = g;
          ctx.fillRect(x - 6, y - 6, 12, 12);
        }
      }

      // archivos
      for (let i = 0; i < N; i++) {
        const on = !dim || modOf[i] === hm;
        const tw = reduce ? 0.8 : 0.65 + 0.35 * Math.sin(t * 1.6 + phase[i] * 3);
        ctx.fillStyle = on ? `rgba(255,255,255,${(0.55 + 0.4 * tw).toFixed(3)})` : 'rgba(255,255,255,0.12)';
        ctx.beginPath();
        ctx.arc(px[i], py[i], size[i] * (on && dim ? 1.25 : 1), 0, Math.PI * 2);
        ctx.fill();
      }

      // etiquetas de módulos
      const maxLabels = W < 520 ? 7 : W < 820 ? 12 : 99;
      const fs = W < 520 ? 8.5 : 10;
      ctx.textBaseline = 'top';
      const placed = [[X(data.hub[0]) - 40, Y(data.hub[1]) - 12, 80, 40]];
      order.slice(0, maxLabels).forEach((mi) => {
        const m = data.modules[mi];
        const x = X(m.p[0]), y = Y(m.p[1]);
        const hot = mi === hm;
        // caja de la etiqueta: si choca con otra ya puesta, solo se dibuja el cuadrito (o la del módulo resaltado)
        ctx.font = `700 ${fs}px "Space Mono", ui-monospace, monospace`;
        const bw = Math.max(ctx.measureText(m[app.lang].toUpperCase()).width, fs * 11) + 14, bh = fs * 2 + 6;
        const flip = x + bw > W - 8; // sin espacio a la derecha: el texto va a la izquierda del cuadrito
        const box = flip ? [x - bw + 6, y - 7, bw, bh] : [x - 6, y - 7, bw, bh];
        const hit = placed.some((q) => box[0] < q[0] + q[2] && q[0] < box[0] + box[2] && box[1] < q[1] + q[3] && q[1] < box[1] + box[3]);
        const showText = !hit || hot;
        if (!hit) placed.push(box);
        const a = dim && !hot ? 0.3 : 1;
        ctx.strokeStyle = `rgba(255,255,255,${0.85 * a})`;
        ctx.fillStyle = '#05050a';
        ctx.lineWidth = 1;
        ctx.fillRect(x - 5, y - 5, 10, 10);
        ctx.strokeRect(x - 5, y - 5, 10, 10);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        if (!showText) return;
        ctx.font = `700 ${fs}px "Space Mono", ui-monospace, monospace`;
        ctx.textAlign = flip ? 'end' : 'start';
        const tx = flip ? x - 10 : x + 10;
        ctx.fillText(m[app.lang].toUpperCase(), tx, y - 6);
        ctx.font = `400 ${fs - 1}px "Space Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(200,200,215,${0.75 * a})`;
        ctx.fillText(`${m.files} ${copy[app.lang].files} · ${nf(m.lines)} ${copy[app.lang].lin}`, tx, y + fs - 3);
        ctx.textAlign = 'start';
      });

      // centro
      ctx.fillStyle = '#05050a';
      ctx.fillRect(hx - 9, hy - 9, 18, 18);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(hx - 9, hy - 9, 18, 18);
      const pr = reduce ? 4 : 3.5 + Math.sin(t * 2.2) * 1.2;
      ctx.fillStyle = '#ec4880';
      ctx.fillRect(hx - pr, hy - pr, pr * 2, pr * 2);
      ctx.fillStyle = '#fff';
      ctx.font = `700 ${fs + 1}px "Space Mono", ui-monospace, monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('AURALOOP', hx, hy + 14);
      ctx.textAlign = 'start';
    }

    function loop(ms) {
      if (visible) draw(ms - t0);
      raf = requestAnimationFrame(loop);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      let best = -1, bd = 26 * 26;
      for (let i = 0; i < N; i++) {
        const d = (px[i] - mx) ** 2 + (py[i] - my) ** 2;
        if (d < bd) { bd = d; best = i; }
      }
      for (let mi = 0; mi < data.modules.length; mi++) {
        const m = data.modules[mi];
        const d = (X(m.p[0]) - mx) ** 2 + (Y(m.p[1]) - my) ** 2;
        if (d < bd) { bd = d; best = -2 - mi; }
      }
      hoverMod = best === -1 ? -1 : best <= -2 ? -2 - best : modOf[best];
      if (reduce) draw(0);
    }
    function onLeave() { hoverMod = -1; if (reduce) draw(0); }

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting));
    io.observe(wrap);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    resize();
    if (!reduce) raf = requestAnimationFrame(loop);
    else draw(0);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  });
</script>

<article class="graph glass-card">
  <header class="g-head">
    <span class="g-eyebrow">{c.eyebrow}</span>
    <h3 class="g-title">{c.title}</h3>
    <p class="g-intro">{c.intro}</p>
  </header>

  <div class="g-stage" bind:this={wrap}>
    <canvas bind:this={canvas} role="img" aria-label={c.aria}></canvas>
    <div class="g-hud" aria-hidden="true">
      <span class="hud-t">KNOWLEDGE GRAPH // AURALOOP</span>
      <span class="hud-s">{nf(s.files)} {c.files} · {nf(s.lines)} {c.lines} · {nf(s.links)} {c.links} · {s.modules} {c.mods}</span>
    </div>
    {#if hoverMod >= 0}
      <div class="g-tip" aria-hidden="true">
        {data.modules[hoverMod][app.lang]} · {data.modules[hoverMod].files} {c.files} · {nf(data.modules[hoverMod].lines)} {c.lines}
      </div>
    {/if}
    <span class="g-foot" aria-hidden="true">{c.foot}</span>
  </div>

  <dl class="g-stats">
    <div><dt>{c.files}</dt><dd>{nf(s.files)}</dd></div>
    <div><dt>{c.lines}</dt><dd>{nf(s.lines)}</dd></div>
    <div><dt>{c.links}</dt><dd>{nf(s.links)}</dd></div>
    <div><dt>{c.mods}</dt><dd>{s.modules}</dd></div>
  </dl>
</article>

<style>
  .graph {
    padding: 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
    margin-top: 1.4rem;
  }
  .g-head { display: flex; flex-direction: column; gap: 0.5rem; }
  .g-eyebrow {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--green);
  }
  .g-title { font-family: var(--font-heading); font-size: 1.5rem; margin: 0; }
  .g-intro { color: var(--muted); font-size: 0.92rem; line-height: 1.55; max-width: 70ch; margin: 0; }

  .g-stage {
    position: relative;
    aspect-ratio: 16 / 9;
    min-height: 320px;
    border-radius: 14px;
    overflow: hidden;
    background: #05050a;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
  canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: crosshair; }

  .g-hud {
    position: absolute;
    top: 12px;
    left: 14px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    pointer-events: none;
    font-family: var(--font-mono);
    color: #fff;
  }
  .hud-t { font-size: 0.66rem; font-weight: 700; letter-spacing: 0.08em; }
  .hud-s { font-size: 0.6rem; color: rgba(210, 210, 225, 0.75); font-variant-numeric: tabular-nums; }
  .g-tip {
    position: absolute;
    top: 12px;
    right: 14px;
    max-width: 60%;
    padding: 5px 10px;
    border-radius: 6px;
    background: rgba(236, 72, 128, 0.16);
    border: 1px solid rgba(236, 72, 128, 0.5);
    color: #fff;
    font-family: var(--font-mono);
    font-size: 0.66rem;
    pointer-events: none;
  }
  .g-foot {
    position: absolute;
    right: 14px;
    bottom: 10px;
    font-family: var(--font-mono);
    font-size: 0.58rem;
    color: rgba(210, 210, 225, 0.5);
    pointer-events: none;
  }

  .g-stats {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 0.8rem;
    margin: 0;
  }
  .g-stats div { display: flex; flex-direction: column; gap: 2px; }
  .g-stats dt {
    font-family: var(--font-mono);
    font-size: 0.66rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .g-stats dd {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.4rem;
    font-variant-numeric: tabular-nums;
  }
  @media (max-width: 560px) {
    .g-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .hud-s { display: none; }
    .g-foot { display: none; }
  }
</style>
