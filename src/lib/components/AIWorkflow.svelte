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
          <div class="ai-content">
            <div class="ai-header">
              <h3 class="ai-name">{tool.name}</h3>
              {#if tool.certification}
                <a 
                  href={tool.certification.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  class="cert-badge"
                  title={app.lang === 'es' ? 'Ver Certificación Oficial' : 'View Official Certification'}
                >
                  <Icon name="award" size={12} stroke="var(--green)" />
                  <span>{tool.certification.label[app.lang]}</span>
                  <Icon name="arrowUpRight" size={10} stroke="var(--muted)" />
                </a>
              {/if}
            </div>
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
  .ai-content {
    flex-grow: 1;
  }
  .ai-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
    margin-bottom: 0.25rem;
  }
  .cert-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    background: rgba(52, 211, 153, 0.08);
    border: 1px solid rgba(52, 211, 153, 0.2);
    color: var(--green);
    font-size: 0.7rem;
    font-weight: 600;
    padding: 0.15rem 0.45rem;
    border-radius: 9999px;
    text-decoration: none;
    transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
    white-space: nowrap;
  }
  .cert-badge:hover {
    background: rgba(52, 211, 153, 0.15);
    border-color: rgba(52, 211, 153, 0.4);
    transform: translateY(-1px);
  }
  .ai-name {
    font-size: 1rem;
    font-weight: 700;
  }
  .ai-desc {
    color: var(--muted);
    font-size: 0.85rem;
    line-height: 1.5;
  }
</style>
