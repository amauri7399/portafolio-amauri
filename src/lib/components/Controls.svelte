<script>
  import { app } from '../store.svelte.js';
  import Icon from './Icon.svelte';
</script>

<div class="controls glass-card">
  <!-- Language segmented chip with a sliding pill -->
  <div class="lang" role="group" aria-label={app.t.controls.language}>
    <span class="lang-pill" class:es={app.lang === 'es'} aria-hidden="true"></span>
    <button
      class="lang-btn"
      class:active={app.lang === 'en'}
      aria-pressed={app.lang === 'en'}
      onclick={() => app.setLang('en')}
    >
      EN
    </button>
    <button
      class="lang-btn"
      class:active={app.lang === 'es'}
      aria-pressed={app.lang === 'es'}
      onclick={() => app.setLang('es')}
    >
      ES
    </button>
  </div>

  <span class="divider" aria-hidden="true"></span>

  <!-- Theme toggle -->
  <button
    class="theme-btn"
    onclick={() => app.toggleTheme()}
    aria-label={app.theme === 'dark' ? app.t.controls.toLight : app.t.controls.toDark}
    title={app.theme === 'dark' ? app.t.controls.toLight : app.t.controls.toDark}
  >
    <span class="theme-icon" class:flip={app.theme === 'light'}>
      <Icon name={app.theme === 'dark' ? 'moon' : 'sun'} size={16} stroke="var(--text)" />
    </span>
  </button>
</div>

<style>
  .controls {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    padding: 0.3rem;
    border-radius: 100px;
  }

  .lang {
    position: relative;
    display: flex;
    align-items: center;
  }
  .lang-pill {
    position: absolute;
    top: 0;
    left: 0;
    width: 50%;
    height: 100%;
    border-radius: 100px;
    background: linear-gradient(120deg, var(--accent), var(--accent2));
    box-shadow: 0 4px 14px -4px color-mix(in srgb, var(--accent) 60%, transparent);
    transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .lang-pill.es {
    transform: translateX(100%);
  }
  .lang-btn {
    position: relative;
    z-index: 1;
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    padding: 0.34rem 0.7rem;
    color: var(--muted);
    transition: color 0.25s ease;
  }
  .lang-btn.active {
    color: #fff;
  }

  .divider {
    width: 1px;
    height: 18px;
    background: var(--border);
  }

  .theme-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: none;
    background: none;
    cursor: pointer;
    transition: background 0.2s ease;
  }
  .theme-btn:hover {
    background: var(--surface-2);
  }
  .theme-icon {
    display: inline-flex;
    transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
  }
  .theme-icon.flip {
    transform: rotate(180deg);
  }
</style>
