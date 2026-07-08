<script>
  import Icon from './Icon.svelte';
  import Controls from './Controls.svelte';
  import { app } from '../store.svelte.js';

  const links = [
    { href: '#about', key: 'about' },
    { href: '#work', key: 'work' },
    { href: '#ai', key: 'ai' },
    { href: '#stack', key: 'stack' },
    { href: '#experience', key: 'experience' },
    { href: '#contact', key: 'contact' }
  ];

  let scrolled = $state(false);
  let menuOpen = $state(false);

  function onScroll() {
    scrolled = window.scrollY > 20;
  }

  function go(e, href) {
    e.preventDefault();
    menuOpen = false;
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  }
</script>

<svelte:window on:scroll={onScroll} />

<header class="nav" class:scrolled>
  <nav class="nav-inner container">
    <a href="#top" class="brand" onclick={(e) => go(e, '#top')}>
      <span class="brand-mark">✦</span>
      <span class="brand-text">Amauri<span class="brand-dot">.</span></span>
    </a>

    <div class="nav-links" class:open={menuOpen}>
      {#each links as link}
        <a href={link.href} onclick={(e) => go(e, link.href)}>{app.t.nav[link.key]}</a>
      {/each}
    </div>

    <div class="nav-right">
      <Controls />
      <button
        class="nav-toggle"
        aria-label="Toggle menu"
        onclick={() => (menuOpen = !menuOpen)}
      >
        <Icon name={menuOpen ? 'close' : 'menu'} stroke="var(--text)" />
      </button>
    </div>
  </nav>
</header>

<style>
  .nav {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    transition: background 0.3s ease, border-color 0.3s ease;
    border-bottom: 1px solid transparent;
  }
  .nav.scrolled {
    background: var(--nav-bg);
    backdrop-filter: blur(16px);
    border-bottom-color: var(--border);
  }
  .nav-inner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 68px;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: 1.1rem;
  }
  .brand-mark {
    color: var(--accent);
    font-size: 1rem;
  }
  .brand-dot { color: var(--accent); }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 1.75rem;
  }
  .nav-links a {
    font-family: var(--font-mono);
    font-size: 0.8rem;
    color: var(--muted);
    transition: color 0.2s ease;
    position: relative;
  }
  .nav-links a:hover { color: var(--text); }

  .nav-right {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .nav-toggle {
    display: none;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.4rem;
  }

  @media (max-width: 820px) {
    .nav-links {
      position: absolute;
      top: 68px;
      left: 0;
      right: 0;
      flex-direction: column;
      align-items: flex-start;
      gap: 0;
      background: var(--nav-solid);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--border);
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.35s ease;
    }
    .nav-links.open { max-height: 360px; }
    .nav-links a {
      width: 100%;
      padding: 1rem 1.5rem;
      font-size: 0.95rem;
      border-top: 1px solid var(--border);
    }
    .nav-toggle { display: inline-flex; }
  }
</style>
