<script>
  import Icon from './Icon.svelte';
  import { app } from '../store.svelte.js';
  let { project } = $props();

  const base = import.meta.env.BASE_URL;

  // Antigravity-style "View case" cursor that follows the mouse inside the
  // thumbnail and scales in on hover. Direct-DOM writes, same lightweight
  // pattern as CustomCursor — only active while pointing at the thumb.
  let thumbEl = $state();
  let cursorEl = $state();

  function onMove(e) {
    if (!cursorEl || !thumbEl) return;
    const r = thumbEl.getBoundingClientRect();
    cursorEl.style.transform =
      `translate(-50%, -50%) translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) scale(1)`;
  }
  function onEnter() {
    if (cursorEl) cursorEl.style.opacity = '1';
  }
  function onLeave() {
    if (cursorEl) {
      cursorEl.style.opacity = '0';
      cursorEl.style.transform = cursorEl.style.transform.replace('scale(1)', 'scale(0.4)');
    }
  }
</script>

<article class="card glass-card" style="--card-accent: {project.accent}">
  <div class="card-glow" aria-hidden="true"></div>

  <div class="card-top">
    <span class="card-tag">{project.tag[app.lang]}</span>
    {#if project.link}
      <a
        class="card-link"
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.linkLabel?.[app.lang]}
      >
        <Icon name="arrowUpRight" size={18} stroke="var(--text)" />
      </a>
    {/if}
  </div>

  {#if project.thumb && project.link}
    <a
      class="card-thumb has-preview"
      bind:this={thumbEl}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={project.linkLabel?.[app.lang] ?? project.title}
      onmousemove={onMove}
      onmouseenter={onEnter}
      onmouseleave={onLeave}
    >
      <img class="thumb-img" src={base + project.thumb} alt={project.title} loading="lazy" />
      <span class="thumb-scrim" aria-hidden="true"></span>
      <span class="thumb-cursor" bind:this={cursorEl} aria-hidden="true">
        <Icon name="arrowUpRight" size={15} stroke="var(--bg)" />
        {project.caseLabel?.[app.lang] ?? (app.lang === 'es' ? 'Ver caso' : 'View case')}
      </span>
    </a>
  {/if}

  <h3 class="card-title">{project.title}</h3>
  <p class="card-desc">{project.description[app.lang]}</p>

  {#if project.highlights}
    <ul class="card-highlights">
      {#each project.highlights[app.lang] as h}
        <li>{h}</li>
      {/each}
    </ul>
  {/if}

  {#if project.note}
    <p class="card-note">🔒 {project.note[app.lang]}</p>
  {/if}

  <div class="card-metrics">
    {#each project.metrics[app.lang] as m}
      <span class="metric">{m}</span>
    {/each}
  </div>

  <!-- stack overlay revealed on hover -->
  <div class="card-stack">
    {#each project.stack as s}
      <span class="tag">{s}</span>
    {/each}
  </div>
</article>

<style>
  .card {
    position: relative;
    padding: 1.6rem;
    overflow: hidden;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
      box-shadow 0.3s ease, border-color 0.3s ease;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }
  .card:hover {
    transform: translateY(-6px);
    border-color: color-mix(in srgb, var(--card-accent) 35%, transparent);
    box-shadow: 0 24px 50px -20px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }
  .card-glow {
    position: absolute;
    top: -40%;
    right: -20%;
    width: 60%;
    height: 60%;
    background: radial-gradient(circle, var(--card-accent), transparent 70%);
    opacity: 0;
    filter: blur(40px);
    transition: opacity 0.4s ease;
    pointer-events: none;
  }
  .card:hover .card-glow { opacity: 0.18; }

  .card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .card-tag {
    font-family: var(--font-mono);
    font-size: 0.7rem;
    letter-spacing: 0.03em;
    color: var(--card-accent);
    padding: 0.3rem 0.7rem;
    border-radius: 100px;
    border: 1px solid color-mix(in srgb, var(--card-accent) 30%, transparent);
    background: color-mix(in srgb, var(--card-accent) 8%, transparent);
  }
  .card-link {
    display: inline-flex;
    width: 34px;
    height: 34px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid var(--border);
    transition: background 0.2s ease, transform 0.2s ease;
  }
  .card-link:hover {
    background: color-mix(in srgb, var(--card-accent) 15%, transparent);
    transform: translate(2px, -2px);
  }

  .card-thumb {
    position: relative;
    height: 150px;
    border-radius: 14px;
    background:
      linear-gradient(135deg, color-mix(in srgb, var(--card-accent) 22%, transparent), transparent 60%),
      var(--bg3);
    border: 1px solid var(--border);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }
  .thumb-initial {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: 4rem;
    color: color-mix(in srgb, var(--card-accent) 55%, transparent);
    opacity: 0.5;
  }

  /* ---- image preview (Antigravity-style) ---- */
  .card-thumb.has-preview {
    display: block;
    padding: 0;
    cursor: none;
  }
  .thumb-img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: scale(1.02);
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .card:hover .thumb-img { transform: scale(1.08); }
  .thumb-scrim {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, transparent 40%, color-mix(in srgb, var(--bg3) 55%, transparent));
    opacity: 0;
    transition: opacity 0.4s ease;
  }
  .card-thumb.has-preview:hover .thumb-scrim { opacity: 1; }
  .thumb-cursor {
    position: absolute;
    top: 0;
    left: 0;
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.5rem 0.85rem;
    border-radius: 100px;
    background: var(--card-accent);
    color: var(--bg);
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 700;
    white-space: nowrap;
    pointer-events: none;
    opacity: 0;
    transform: translate(-50%, -50%) scale(0.4);
    transition: opacity 0.25s ease, transform 0.18s ease-out;
    box-shadow: 0 8px 20px -6px rgba(0, 0, 0, 0.5);
    z-index: 3;
  }
  @media (hover: none) {
    .card-thumb.has-preview { cursor: pointer; }
    .thumb-cursor { display: none; }
  }

  .card-title {
    font-size: 1.3rem;
    font-weight: 700;
  }
  .card-desc {
    color: var(--muted);
    font-size: 0.92rem;
    line-height: 1.55;
  }
  .card-highlights {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
  }
  .card-highlights li {
    position: relative;
    padding-left: 1rem;
  }
  .card-highlights li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.6em;
    width: 0.38rem;
    height: 0.38rem;
    border-radius: 50%;
    background: var(--card-accent);
  }
  .card-note {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
  }

  .card-metrics {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: auto;
  }
  .metric {
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--text);
    padding: 0.3rem 0.7rem;
    border-radius: 100px;
    background: var(--surface-2);
    border: 1px solid var(--border);
  }

  .card-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.45rem;
    max-height: 0;
    opacity: 0;
    overflow: hidden;
    transition: max-height 0.4s ease, opacity 0.3s ease, margin-top 0.3s ease;
  }
  .card:hover .card-stack {
    max-height: 120px;
    opacity: 1;
    margin-top: 0.2rem;
  }
</style>
