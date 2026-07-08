<script>
  import { reveal } from '../actions.js';
  import Icon from './Icon.svelte';
  import { app } from '../store.svelte.js';
</script>

<section id="about" class="section">
  <div class="container">
    <div class="reveal" use:reveal>
      <span class="section-label"><Icon name="user" size={14} stroke="var(--accent)" /> {app.t.about.label}</span>
      <h2 class="section-title">{app.t.about.title}</h2>
    </div>

    <div class="about-grid">
      <div class="about-text reveal" use:reveal>
        <p>{@html app.t.about.p1}</p>
        <p>{@html app.t.about.p2}</p>
      </div>

      <div class="about-stats reveal" use:reveal>
        {#each app.t.about.stats as h}
          <div class="stat glass-card">
            <span class="stat-value gradient-text">{h.value}</span>
            <span class="stat-label">{h.label}</span>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .about-grid {
    display: grid;
    grid-template-columns: 1.6fr 1fr;
    gap: 3rem;
    margin-top: 2.5rem;
  }
  .about-text p {
    color: var(--muted);
    font-size: 1.05rem;
    margin-bottom: 1.2rem;
  }
  .about-text :global(strong) { color: var(--text); font-weight: 600; }

  .about-stats {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .stat {
    padding: 1.4rem 1.6rem;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  .stat-value {
    font-family: var(--font-heading);
    font-weight: 800;
    font-size: 2.4rem;
    line-height: 1;
  }
  .stat-label {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
  }

  @media (max-width: 820px) {
    .about-grid { grid-template-columns: 1fr; gap: 2rem; }
    .about-stats { flex-direction: row; flex-wrap: wrap; }
    .stat { flex: 1; min-width: 140px; }
  }
</style>
