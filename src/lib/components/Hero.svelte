<script>
  import Icon from './Icon.svelte';
  import HeroCanvas from './HeroCanvas.svelte';
  import { app } from '../store.svelte.js';

  let display = $state('');
  let phraseIndex = $state(0);
  let deleting = $state(false);

  $effect(() => {
    const phrases = app.t.hero.roles;
    const current = phrases[phraseIndex % phrases.length];
    let timeout;

    if (!deleting && display === current) {
      // pause at full word
      timeout = setTimeout(() => (deleting = true), 1600);
    } else if (deleting && display === '') {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    } else {
      const next = deleting
        ? current.slice(0, display.length - 1)
        : current.slice(0, display.length + 1);
      timeout = setTimeout(() => (display = next), deleting ? 45 : 85);
    }

    return () => clearTimeout(timeout);
  });

  function scrollTo(id) {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<section id="top" class="hero">
  <div class="hero-bg" aria-hidden="true"></div>
  <HeroCanvas />
  <div class="hero-fade" aria-hidden="true"></div>
  <div class="hero-grain" aria-hidden="true"></div>

  <div class="container hero-inner">
    <div class="badge">
      <span class="badge-dot"></span>
      {app.t.hero.badge}
    </div>

    <h1 class="hero-name">Amauri Rodriguez Santos</h1>

    <div class="hero-role">
      <span class="gradient-text">{display}</span><span class="caret">|</span>
    </div>

    <p class="hero-sub">{app.t.hero.subtitle}</p>

    <div class="hero-cta">
      <button class="btn btn-primary" onclick={() => scrollTo('#work')}>
        {app.t.hero.viewWork}
        <Icon name="arrowRight" size={18} stroke="var(--bg)" />
      </button>
      <a class="btn btn-ghost" href="./cv/Amauri-Rodriguez-EN.pdf" download>
        {app.t.hero.downloadCv}
        <Icon name="download" size={18} stroke="var(--text)" />
      </a>
    </div>

    <div class="hero-meta">
      <span class="meta-item">
        <Icon name="mapPin" size={15} /> {app.t.hero.location}
      </span>
      <span class="meta-sep">/</span>
      <span class="meta-item">
        <Icon name="globe" size={15} /> {app.t.hero.languages}
      </span>
    </div>
  </div>

  <button class="scroll-hint" onclick={() => scrollTo('#about')} aria-label={app.t.hero.scroll}>
    <span>{app.t.hero.scroll}</span>
    <span class="scroll-line"></span>
  </button>
</section>

<style>
  .hero {
    position: relative;
    min-height: 100svh;
    display: flex;
    align-items: center;
    overflow: hidden;
    z-index: 2;
  }

  /* very subtle animated gradient background */
  .hero-bg {
    position: absolute;
    inset: -20%;
    z-index: 0;
    background:
      radial-gradient(40% 50% at 20% 25%, rgba(99, 102, 241, 0.16), transparent 70%),
      radial-gradient(35% 45% at 80% 20%, rgba(56, 189, 248, 0.12), transparent 70%),
      radial-gradient(45% 55% at 65% 80%, rgba(167, 139, 250, 0.12), transparent 70%);
    filter: blur(20px);
    animation: drift 18s ease-in-out infinite alternate;
  }
  @keyframes drift {
    0% { transform: translate3d(-2%, -1%, 0) scale(1); }
    100% { transform: translate3d(3%, 2%, 0) scale(1.08); }
  }

  /* legibility overlay over the 3D canvas: darker on the text side + bottom */
  .hero-fade {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    background:
      linear-gradient(90deg, var(--bg) 0%, color-mix(in srgb, var(--bg) 55%, transparent) 38%, transparent 70%),
      linear-gradient(0deg, var(--bg) 2%, transparent 30%);
  }

  .hero-grain {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    opacity: 0.04;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  .hero-inner {
    position: relative;
    z-index: 2;
    padding-block: 7rem;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 0.55rem;
    font-family: var(--font-mono);
    font-size: 0.75rem;
    letter-spacing: 0.04em;
    padding: 0.4rem 0.9rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: rgba(52, 211, 153, 0.04);
    color: var(--text);
    margin-bottom: 1.8rem;
  }
  .badge-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--green);
    box-shadow: 0 0 10px var(--green);
    animation: pulse-dot 1.8s ease-in-out infinite;
  }

  .hero-name {
    font-size: clamp(2.6rem, 9vw, 5.5rem);
    font-weight: 800;
    line-height: 0.98;
    margin-bottom: 0.8rem;
  }

  .hero-role {
    font-family: var(--font-heading);
    font-weight: 700;
    font-size: clamp(1.3rem, 4.5vw, 2.4rem);
    min-height: 1.4em;
    margin-bottom: 1.6rem;
  }
  .caret {
    color: var(--accent2);
    font-weight: 400;
    animation: blink 1s step-end infinite;
    margin-left: 2px;
  }

  .hero-sub {
    max-width: 42ch;
    color: var(--muted);
    font-size: clamp(1rem, 2.4vw, 1.15rem);
    margin-bottom: 2.4rem;
  }

  .hero-cta {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    margin-bottom: 2.6rem;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    padding: 0.85rem 1.4rem;
    border-radius: 100px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    border: 1px solid transparent;
  }
  .btn-primary {
    background: var(--text);
    color: var(--bg);
    font-weight: 700;
  }
  .btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 30px rgba(232, 232, 240, 0.15);
  }
  .btn-ghost {
    background: var(--surface);
    border-color: var(--border);
    color: var(--text);
  }
  .btn-ghost:hover {
    border-color: var(--border-accent);
    transform: translateY(-2px);
  }

  .hero-meta {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.8rem;
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--muted);
  }
  .meta-item { display: inline-flex; align-items: center; gap: 0.45rem; }
  .meta-sep { opacity: 0.4; }

  .scroll-hint {
    position: absolute;
    bottom: 2rem;
    left: 50%;
    transform: translateX(-50%);
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: 0.65rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--muted);
  }
  .scroll-line {
    width: 1px;
    height: 34px;
    background: linear-gradient(var(--muted), transparent);
    animation: scrollPulse 2s ease-in-out infinite;
  }
  @keyframes scrollPulse {
    0%, 100% { opacity: 0.3; transform: scaleY(0.7); transform-origin: top; }
    50% { opacity: 1; transform: scaleY(1); }
  }
  @media (max-width: 600px) {
    .scroll-hint { display: none; }
  }
</style>
