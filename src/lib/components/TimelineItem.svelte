<script>
  import { app } from '../store.svelte.js';
  let { item } = $props();
</script>

<div class="t-item">
  <div class="t-marker" aria-hidden="true">
    <span class="t-dot"></span>
  </div>
  <div class="t-content glass-card">
    <div class="t-head">
      <h3 class="t-company">{item.company}</h3>
      <span class="t-period">{item.period[app.lang]}</span>
    </div>
    <div class="t-role-row">
      <span class="t-role">{item.role[app.lang]}</span>
      {#if item.badge}
        <span class="t-badge t-badge-{item.badge.kind}">{item.badge.label[app.lang]}</span>
      {/if}
    </div>
    <p class="t-desc">{item.description[app.lang]}</p>
  </div>
</div>

<style>
  .t-item {
    position: relative;
    display: grid;
    grid-template-columns: 28px 1fr;
    gap: 1.2rem;
    padding-bottom: 1.6rem;
  }
  .t-marker {
    display: flex;
    justify-content: center;
    padding-top: 0.4rem;
  }
  .t-dot {
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--bg);
    border: 2px solid var(--accent);
    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.12);
    z-index: 2;
  }
  .t-content {
    padding: 1.3rem 1.5rem;
    transition: border-color 0.25s ease, transform 0.25s ease;
  }
  .t-content:hover {
    border-color: var(--border-accent);
    transform: translateX(4px);
  }
  .t-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .t-company { font-size: 1.15rem; font-weight: 700; }
  .t-period {
    font-family: var(--font-mono);
    font-size: 0.75rem;
    color: var(--muted);
  }
  .t-role-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.6rem;
    margin: 0.4rem 0 0.6rem;
  }
  .t-role {
    font-size: 0.9rem;
    color: var(--accent2);
    font-weight: 500;
  }
  .t-badge {
    font-family: var(--font-mono);
    font-size: 0.68rem;
    padding: 0.22rem 0.6rem;
    border-radius: 100px;
    border: 1px solid var(--border);
  }
  .t-badge-accent { color: var(--accent3); border-color: rgba(56, 189, 248, 0.3); background: rgba(56, 189, 248, 0.06); }
  .t-badge-green { color: var(--green); border-color: rgba(52, 211, 153, 0.3); background: rgba(52, 211, 153, 0.06); }
  .t-badge-muted { color: var(--muted); }
  .t-desc { color: var(--muted); font-size: 0.88rem; line-height: 1.55; }
</style>
