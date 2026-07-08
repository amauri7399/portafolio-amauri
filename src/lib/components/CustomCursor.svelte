<script>
  // Small dot that follows the mouse with a soft lag.
  // Hidden on touch / coarse-pointer devices.
  let x = $state(0);
  let y = $state(0);
  let tx = 0, ty = 0;
  let enabled = $state(false);
  let hovering = $state(false);

  $effect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    enabled = true;

    let raf;
    const onMove = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      const el = e.target;
      hovering = !!el.closest?.('a, button, [role="button"]');
    };

    const loop = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  });
</script>

{#if enabled}
  <div
    class="cursor-dot"
    class:hovering
    style="transform: translate({x}px, {y}px)"
    aria-hidden="true"
  ></div>
{/if}

<style>
  .cursor-dot {
    position: fixed;
    top: 0;
    left: 0;
    width: 28px;
    height: 28px;
    margin: -14px 0 0 -14px;
    border-radius: 50%;
    border: 1px solid var(--border-accent);
    background: rgba(99, 102, 241, 0.08);
    pointer-events: none;
    z-index: 9999;
    transition: width 0.2s ease, height 0.2s ease, background 0.2s ease,
      border-color 0.2s ease;
    will-change: transform;
  }
  .cursor-dot.hovering {
    width: 48px;
    height: 48px;
    margin: -24px 0 0 -24px;
    background: rgba(167, 139, 250, 0.12);
    border-color: var(--accent2);
  }
</style>
