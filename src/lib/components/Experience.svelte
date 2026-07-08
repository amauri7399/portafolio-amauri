<script>
  import { experience } from '../data/experience.js';
  import { reveal } from '../actions.js';
  import TimelineItem from './TimelineItem.svelte';
  import Icon from './Icon.svelte';
  import { app } from '../store.svelte.js';
</script>

<section id="experience" class="section">
  <div class="container">
    <div class="reveal" use:reveal>
      <span class="section-label"><Icon name="briefcase" size={14} stroke="var(--accent)" /> {app.t.experience.label}</span>
      <h2 class="section-title">{app.t.experience.title}</h2>
    </div>

    <div class="timeline">
      <div class="timeline-rail" aria-hidden="true"></div>
      {#each experience as item, i}
        <div class="reveal" use:reveal style="transition-delay: {i * 70}ms">
          <TimelineItem {item} />
        </div>
      {/each}
    </div>
  </div>
</section>

<style>
  .timeline {
    position: relative;
    margin-top: 2.8rem;
    max-width: 720px;
  }
  .timeline-rail {
    position: absolute;
    left: 13px;
    top: 8px;
    bottom: 20px;
    width: 1px;
    background: linear-gradient(var(--accent), var(--border) 80%, transparent);
  }
</style>
