<script>
  // Design-system chips with a live CSS mini-preview popover on hover.
  // Each preview is a tiny self-contained scene that captures the essence of
  // that design language — no video, no assets, near-zero weight. Shows that
  // Amauri actually understands each system, not just lists it.
  import { designSystems } from '../data/tools.js';
  import { app } from '../store.svelte.js';
</script>

<div class="ds-badges">
  {#each designSystems as ds}
    <span class="ds-chip">
      <span class="ds-name">{ds.name}</span>

      <span class="ds-pop" role="tooltip">
        <span class="ds-preview kind-{ds.kind}" style={ds.color ? `--swatch:${ds.color}` : ''}>
          {#if ds.kind === 'material'}
            <span class="m-card">
              <span class="m-bar"></span>
              <span class="m-btn">Button</span>
              <span class="m-fab">+</span>
            </span>
          {:else if ds.kind === 'apple'}
            <span class="a-seg"><span class="a-seg-on">Aa</span><span>Aa</span></span>
            <span class="a-toggle"><span class="a-knob"></span></span>
          {:else if ds.kind === 'fluent'}
            <span class="f-acrylic"><span class="f-row"></span><span class="f-row short"></span></span>
          {:else if ds.kind === 'a11y'}
            <span class="x-focus">Aa</span>
            <span class="x-badge">AA ✓</span>
          {:else if ds.kind === 'glass'}
            <span class="g-blob g-b1"></span>
            <span class="g-blob g-b2"></span>
            <span class="g-card">glass</span>
          {:else if ds.kind === 'liquid'}
            <span class="l-card"><span class="l-shine"></span>liquid</span>
          {:else if ds.kind === 'neuro'}
            <span class="n-btn">●</span>
          {:else if ds.kind === 'skeuo'}
            <span class="s-switch"><span class="s-knob"></span></span>
          {:else}
            <span class="sw-dots"><i></i><i></i><i></i></span>
            <span class="sw-btn">Button</span>
          {/if}
        </span>
        <span class="ds-blurb">{ds.blurb[app.lang]}</span>
      </span>
    </span>
  {/each}
</div>

<style>
  .ds-badges {
    display: flex;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin-top: 1rem;
  }

  .ds-chip {
    position: relative;
    display: inline-flex;
    align-items: center;
    padding: 0.4rem 0.9rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-family: var(--font-mono);
    font-size: 0.78rem;
    color: var(--text);
    cursor: default;
    transition: border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;
  }
  .ds-chip:hover {
    border-color: var(--border-accent);
    color: var(--accent2);
    transform: translateY(-2px);
  }

  /* ---- popover ------------------------------------------------------ */
  .ds-pop {
    position: absolute;
    bottom: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%) translateY(6px) scale(0.96);
    transform-origin: bottom center;
    width: 230px;
    padding: 12px;
    border-radius: 16px;
    background: var(--nav-solid);
    border: 1px solid var(--border);
    box-shadow: 0 18px 50px -18px rgba(0, 0, 0, 0.6);
    backdrop-filter: blur(14px);
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transition: opacity 0.22s ease, transform 0.22s cubic-bezier(0.16, 1, 0.3, 1);
    z-index: 30;
  }
  .ds-chip:hover .ds-pop {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0) scale(1);
  }
  /* little arrow */
  .ds-pop::after {
    content: '';
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    border: 6px solid transparent;
    border-top-color: var(--border);
  }

  .ds-preview {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    height: 92px;
    border-radius: 11px;
    overflow: hidden;
    background:
      radial-gradient(120% 120% at 30% 0%, rgba(255, 255, 255, 0.05), transparent),
      var(--bg3);
    border: 1px solid var(--border);
  }
  .ds-blurb {
    display: block;
    margin-top: 9px;
    font-family: var(--font-body);
    font-size: 0.74rem;
    line-height: 1.35;
    color: var(--muted);
  }

  /* ===== Material 3 ===== */
  .m-card {
    position: relative;
    width: 120px;
    height: 64px;
    border-radius: 14px;
    background: linear-gradient(160deg, #4d57c4, #6b53b8);
    box-shadow: 0 6px 16px -6px rgba(77, 87, 196, 0.7);
  }
  .m-bar { position: absolute; top: 12px; left: 12px; width: 56px; height: 7px; border-radius: 4px; background: rgba(255, 255, 255, 0.85); }
  .m-btn {
    position: absolute; bottom: 11px; left: 12px;
    padding: 4px 12px; border-radius: 999px;
    background: #cfd2ff; color: #2a2f6b;
    font-family: var(--font-mono); font-size: 9px; font-weight: 700;
  }
  .m-fab {
    position: absolute; right: -8px; bottom: -8px;
    width: 30px; height: 30px; border-radius: 10px;
    background: #ffd9a0; color: #6b3f00;
    display: grid; place-items: center; font-size: 18px; font-weight: 700;
    box-shadow: 0 6px 14px -4px rgba(0, 0, 0, 0.5);
    animation: m-fab-pulse 2.4s ease-in-out infinite;
  }
  @keyframes m-fab-pulse { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }

  /* ===== Apple HIG ===== */
  .a-seg { display: inline-flex; padding: 3px; border-radius: 9px; background: rgba(120, 120, 130, 0.25); }
  .a-seg span { padding: 4px 10px; border-radius: 7px; font-size: 10px; color: var(--text); }
  .a-seg-on { background: #fff; color: #111 !important; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25); }
  .a-toggle {
    width: 44px; height: 26px; border-radius: 999px; background: #34c759; position: relative;
    box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.08);
  }
  .a-knob {
    position: absolute; top: 2px; left: 2px; width: 22px; height: 22px; border-radius: 50%;
    background: #fff; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.25);
    animation: a-slide 2.6s ease-in-out infinite;
  }
  @keyframes a-slide { 0%, 40% { left: 2px; } 60%, 100% { left: 20px; } }

  /* ===== Fluent 2 (acrylic) ===== */
  .f-acrylic {
    width: 130px; height: 66px; border-radius: 10px; padding: 12px;
    background: linear-gradient(135deg, rgba(0, 120, 212, 0.35), rgba(120, 120, 200, 0.18));
    backdrop-filter: blur(6px);
    border: 1px solid rgba(255, 255, 255, 0.18);
    box-shadow: 0 8px 20px -10px rgba(0, 80, 180, 0.6);
    display: flex; flex-direction: column; gap: 8px; justify-content: center;
  }
  .f-row { height: 8px; border-radius: 4px; background: rgba(255, 255, 255, 0.7); }
  .f-row.short { width: 60%; background: rgba(255, 255, 255, 0.4); }

  /* ===== A11y ===== */
  .x-focus {
    display: grid; place-items: center; width: 46px; height: 46px; border-radius: 10px;
    background: #111; color: #fff; font-weight: 700; font-size: 15px;
    box-shadow: 0 0 0 3px #0a0a0f, 0 0 0 6px #4ade80;
    animation: x-focus-ring 2s ease-in-out infinite;
  }
  @keyframes x-focus-ring { 0%, 100% { box-shadow: 0 0 0 3px var(--bg3), 0 0 0 6px #4ade80; } 50% { box-shadow: 0 0 0 3px var(--bg3), 0 0 0 8px #4ade80; } }
  .x-badge { padding: 4px 9px; border-radius: 7px; background: #14532d; color: #86efac; font-size: 10px; font-weight: 700; }

  /* ===== Glassmorphism ===== */
  .g-blob { position: absolute; border-radius: 50%; filter: blur(14px); }
  .g-b1 { width: 70px; height: 70px; background: #ec4899; top: 8px; left: 14px; }
  .g-b2 { width: 60px; height: 60px; background: #38bdf8; bottom: 6px; right: 18px; }
  .g-card {
    position: relative; z-index: 2; padding: 16px 22px; border-radius: 12px;
    background: rgba(255, 255, 255, 0.12);
    border: 1px solid rgba(255, 255, 255, 0.35);
    backdrop-filter: blur(8px);
    color: #fff; font-size: 11px; font-family: var(--font-mono);
  }

  /* ===== Liquid Glass ===== */
  .l-card {
    position: relative; overflow: hidden; padding: 16px 26px; border-radius: 14px;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.05));
    border: 1px solid rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(8px);
    color: #fff; font-size: 11px; font-family: var(--font-mono);
  }
  .l-shine {
    position: absolute; top: 0; left: -60%; width: 50%; height: 100%;
    background: linear-gradient(100deg, transparent, rgba(255, 255, 255, 0.55), transparent);
    transform: skewX(-18deg);
    animation: l-sweep 2.8s ease-in-out infinite;
  }
  @keyframes l-sweep { 0% { left: -60%; } 60%, 100% { left: 130%; } }

  /* ===== Neumorphism ===== */
  .n-btn {
    width: 56px; height: 56px; border-radius: 50%;
    display: grid; place-items: center; color: #8b90c4; font-size: 16px;
    background: #e0e2f0;
    box-shadow: 6px 6px 12px #b9bcd4, -6px -6px 12px #ffffff;
    animation: n-press 2.6s ease-in-out infinite;
  }
  @keyframes n-press {
    0%, 100% { box-shadow: 6px 6px 12px #b9bcd4, -6px -6px 12px #fff; }
    50% { box-shadow: inset 5px 5px 10px #b9bcd4, inset -5px -5px 10px #fff; }
  }

  /* ===== Skeuomorphism ===== */
  .s-switch {
    width: 92px; height: 40px; border-radius: 999px; position: relative;
    background: linear-gradient(180deg, #2f7d33, #43a047);
    box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.45), inset 0 -1px 2px rgba(255, 255, 255, 0.3);
    border: 1px solid rgba(0, 0, 0, 0.35);
  }
  .s-knob {
    position: absolute; top: 3px; left: 3px; width: 33px; height: 33px; border-radius: 50%;
    background: linear-gradient(180deg, #ffffff, #c9ccd6);
    box-shadow: 0 3px 5px rgba(0, 0, 0, 0.5), inset 0 1px 1px #fff;
    animation: s-slide 2.8s ease-in-out infinite;
  }
  @keyframes s-slide { 0%, 40% { left: 3px; } 60%, 100% { left: 53px; } }

  /* ===== Swatch (component libraries) ===== */
  .sw-dots { display: inline-flex; gap: 6px; }
  .sw-dots i {
    width: 14px; height: 14px; border-radius: 50%; display: inline-block;
    background: var(--swatch, var(--accent));
  }
  .sw-dots i:nth-child(2) { opacity: 0.6; }
  .sw-dots i:nth-child(3) { opacity: 0.3; }
  .sw-btn {
    padding: 6px 14px; border-radius: 8px;
    background: var(--swatch, var(--accent));
    color: #fff; font-size: 10px; font-weight: 700; font-family: var(--font-mono);
    box-shadow: 0 6px 14px -6px var(--swatch, var(--accent));
  }

  @media (prefers-reduced-motion: reduce) {
    .m-fab, .a-knob, .l-shine, .n-btn, .s-knob, .x-focus { animation: none; }
  }

  @media (max-width: 600px) {
    /* keep popover inside the screen on small viewports */
    .ds-pop { width: 200px; }
  }
</style>
