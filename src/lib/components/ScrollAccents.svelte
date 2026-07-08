<script>
  // Ambient gradient orbs spread across the whole page that lag gently
  // behind scroll (classic parallax: they move slower than the content),
  // threading the long page together with motion tied purely to scroll
  // position. Zero cost at rest — only a scroll listener + rAF-batched
  // transform writes on 5 nodes, same direct-DOM pattern as CustomCursor.
  const specs = [
    { top: 16, side: 'left', size: 460, color: 'var(--accent)', lag: 0.25 },
    { top: 30, side: 'right', size: 360, color: 'var(--accent3)', lag: 0.4 },
    { top: 48, side: 'left', size: 420, color: 'var(--green)', lag: 0.3 },
    { top: 66, side: 'right', size: 380, color: 'var(--accent2)', lag: 0.42 },
    { top: 84, side: 'left', size: 440, color: 'var(--yellow)', lag: 0.33 }
  ];

  let wrap;
  let nodes = [];

  $effect(() => {
    if (typeof window === 'undefined' || !wrap) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;

    function update() {
      const y = window.scrollY;
      nodes.forEach((el, i) => {
        if (!el) return;
        const { lag } = specs[i];
        const sway = Math.sin(y * 0.0022 + i * 1.7) * 16;
        el.style.transform = `translate3d(${sway}px, ${lag * y}px, 0)`;
      });
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    update();

    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<div class="accents" bind:this={wrap} aria-hidden="true">
  {#each specs as spec, i}
    <span
      class="orb {spec.side}"
      bind:this={nodes[i]}
      style="top: {spec.top}%; width: {spec.size}px; height: {spec.size}px; background: radial-gradient(circle, {spec.color}, transparent 70%);"
    ></span>
  {/each}
</div>

<style>
  .accents {
    position: absolute;
    inset: 0;
    z-index: 1;
    pointer-events: none;
    overflow: hidden;
  }
  .orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(70px);
    opacity: var(--orb-opacity);
    will-change: transform;
  }
  .orb.left { left: -8%; }
  .orb.right { right: -8%; }

  @media (max-width: 760px) {
    .orb { filter: blur(44px); }
  }
</style>
