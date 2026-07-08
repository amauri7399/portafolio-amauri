<script>
  import { aiTools } from '../data/tools.js';
  import { reveal } from '../actions.js';
  import Icon from './Icon.svelte';
  import { app } from '../store.svelte.js';
</script>

<section id="ai" class="section">
  <div class="container">
    <div class="reveal" use:reveal>
      <span class="section-label"><Icon name="sparkles" size={14} stroke="var(--accent)" /> {app.t.ai.label}</span>
      <h2 class="section-title">{app.t.ai.title}</h2>
      <p class="section-intro">{app.t.ai.intro}</p>
    </div>

    <div class="ai-grid">
      {#each aiTools as tool, i}
        <div class="ai-card glass-card reveal" use:reveal style="transition-delay: {i * 60}ms">
          <div class="ai-icon"><Icon name="cpu" size={18} stroke="var(--accent2)" /></div>
          <div>
            <h3 class="ai-name">{tool.name}</h3>
            <p class="ai-desc">{tool.description[app.lang]}</p>
          </div>
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .section-intro {
    color: var(--muted);
    max-width: 52ch;
    margin-top: 0.5rem;
  }
  .ai-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1rem;
    margin-top: 2.8rem;
  }
  .ai-card {
    display: flex;
    gap: 1rem;
    padding: 1.3rem;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }
  .ai-card:hover {
    transform: translateY(-4px);
    border-color: var(--border-accent);
  }
  .ai-icon {
    flex-shrink: 0;
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(167, 139, 250, 0.08);
    border: 1px solid rgba(167, 139, 250, 0.2);
  }
  .ai-name {
    font-size: 1rem;
    font-weight: 700;
    margin-bottom: 0.25rem;
  }
  .ai-desc {
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
  }
</style>
