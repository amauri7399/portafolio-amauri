<script>
  // Between-section impact band: a giant looping marquee of keywords that
  // reveals on scroll and skews with scroll velocity (fast scroll = stronger
  // lean, then it eases back). Cheap: one CSS keyframe loop + a single passive
  // scroll listener that only runs a short rAF burst while you're moving.
  import { app } from '../store.svelte.js';
  import { reveal } from '../actions.js';

  let { variant = 'craft', dir = 'left' } = $props();

  const sets = {
    craft: {
      en: ['Design', 'Code', 'AI', 'Product', 'Systems'],
      es: ['Diseño', 'Código', 'IA', 'Producto', 'Sistemas']
    },
    impact: {
      en: ['Strategy', 'Prototype', 'Interface', 'Velocity', 'Craft'],
      es: ['Estrategia', 'Prototipo', 'Interfaz', 'Velocidad', 'Detalle']
    }
  };

  const words = $derived(sets[variant][app.lang]);

  let skewEl;

  $effect(() => {
    if (typeof window === 'undefined' || !skewEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastY = window.scrollY;
    let vel = 0;
    let raf = 0;
    let running = false;

    function frame() {
      vel *= 0.86;
      skewEl.style.transform = `skewX(${vel * 0.22}deg)`;
      if (Math.abs(vel) > 0.05) {
        raf = requestAnimationFrame(frame);
      } else {
        skewEl.style.transform = 'skewX(0deg)';
        running = false;
      }
    }

    function onScroll() {
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      vel = Math.max(-14, Math.min(14, dy));
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  });
</script>

<div class="marquee reveal" use:reveal aria-hidden="true">
  <div class="skew" bind:this={skewEl}>
    <div class="track {dir === 'right' ? 'rev' : ''}">
      {#each [0, 1] as copy}
        <div class="group">
          {#each words as word, i}
            <span class="word {i % 2 === 1 ? 'accent' : 'outline'}">{word}</span>
            <span class="sep">✦</span>
          {/each}
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .marquee {
    position: relative;
    z-index: 2;
    overflow: hidden;
    padding: 1.6rem 0;
    user-select: none;
    -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
    mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  }
  .skew {
    transition: transform 0.18s ease-out;
    will-change: transform;
  }
  .track {
    display: flex;
    width: max-content;
    animation: scroll-x 32s linear infinite;
  }
  .track.rev {
    animation-direction: reverse;
  }
  .group {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .word {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: clamp(2.4rem, 7vw, 5.5rem);
    letter-spacing: -0.02em;
    line-height: 1;
    text-transform: uppercase;
    padding: 0 1.4rem;
  }
  .word.outline {
    color: transparent;
    -webkit-text-stroke: 1.4px var(--muted);
    opacity: 0.55;
  }
  .word.accent {
    background: linear-gradient(120deg, var(--accent3), var(--accent2) 50%, var(--accent));
    -webkit-background-clip: text;
    background-clip: text;
    color: transparent;
  }
  .sep {
    color: var(--accent);
    font-size: clamp(1rem, 2vw, 1.6rem);
    opacity: 0.5;
  }

  @keyframes scroll-x {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }

  @media (prefers-reduced-motion: reduce) {
    .track { animation: none; }
  }
</style>
