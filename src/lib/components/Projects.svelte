<script>
  import { projects } from '../data/projects.js';
  import { reveal } from '../actions.js';
  import ProjectCard from './ProjectCard.svelte';
  import Icon from './Icon.svelte';
  import SystemGraph from './SystemGraph.svelte';
  import { app } from '../store.svelte.js';
</script>

<section id="work" class="section section-alt">
  <div class="container">
    <div class="reveal" use:reveal>
      <span class="section-label"><Icon name="layers" size={14} stroke="var(--accent)" /> {app.t.work.label}</span>
      <h2 class="section-title">{app.t.work.title}</h2>
      <p class="section-intro">{app.t.work.intro}</p>
    </div>

    <div class="projects-grid">
      {#each projects as project, i}
        <div class="reveal" use:reveal style="transition-delay: {i * 80}ms">
          <ProjectCard {project} />
        </div>
      {/each}
    </div>

    <div class="reveal" use:reveal>
      <SystemGraph />
    </div>
  </div>
</section>

<style>
  .section-alt { background: var(--bg2); }
  .section-intro {
    color: var(--muted);
    max-width: 50ch;
    margin-top: 0.5rem;
  }
  .projects-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1.4rem;
    margin-top: 2.8rem;
  }
  .projects-grid > .reveal { display: flex; }
  .projects-grid > .reveal > :global(*) { width: 100%; }

  @media (max-width: 760px) {
    .projects-grid { grid-template-columns: 1fr; }
  }
</style>
