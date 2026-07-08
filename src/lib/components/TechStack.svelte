<script>
  import { techStack } from '../data/tools.js';
  import { reveal } from '../actions.js';
  import Icon from './Icon.svelte';
  import DesignSystemChips from './DesignSystemChips.svelte';
  import { app } from '../store.svelte.js';
</script>

<section id="stack" class="section section-alt">
  <div class="container">
    <div class="reveal" use:reveal>
      <span class="section-label"><Icon name="code" size={14} stroke="var(--accent)" /> {app.t.stack.label}</span>
      <h2 class="section-title">{app.t.stack.title}</h2>
    </div>

    <div class="stack-grid reveal" use:reveal>
      {#each techStack as tech}
        <div class="stack-item">
          <span class="stack-dot"></span>
          {tech}
        </div>
      {/each}
    </div>

    <div class="ds-block reveal" use:reveal>
      <span class="section-label"><Icon name="grid" size={14} stroke="var(--accent)" /> {app.t.stack.dsLabel}</span>
      <DesignSystemChips />
    </div>
  </div>
</section>

<style>
  .section-alt { background: var(--bg2); }

  .stack-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 0.8rem;
    margin-top: 2.5rem;
    margin-bottom: 4rem;
  }
  .stack-item {
    display: flex;
    align-items: center;
    gap: 0.7rem;
    padding: 0.9rem 1.1rem;
    border-radius: 14px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-family: var(--font-mono);
    font-size: 0.82rem;
    transition: border-color 0.2s ease, transform 0.2s ease, background 0.2s ease;
  }
  .stack-item:hover {
    border-color: var(--border-accent);
    transform: translateY(-3px);
    background: rgba(99, 102, 241, 0.04);
  }
  .stack-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }

  .ds-block { margin-top: 1rem; }
</style>
