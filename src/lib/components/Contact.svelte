<script>
  import { reveal } from '../actions.js';
  import Icon from './Icon.svelte';
  import { app } from '../store.svelte.js';

  const channels = [
    { icon: 'mail', label: 'Email', value: 'amauri7399@gmail.com', href: 'mailto:amauri7399@gmail.com' },
    { icon: 'whatsapp', label: 'WhatsApp', value: '+52 222 0806340', href: 'https://wa.me/522220806340' },
    { icon: 'linkedin', label: 'LinkedIn', value: 'Amauri Rodriguez Santos', href: 'https://www.linkedin.com/in/amauri-rodriguez-ux-frontend/' },
    { icon: 'behance', label: 'Behance', value: 'amauri73997d1d', href: 'https://www.behance.net/amauri73997d1d' }
  ];

  import cvEnUrl from '../../assets/cv/Amauri_CV_2026_EN.pdf?url';
  import cvEsUrl from '../../assets/cv/Amauri_CV_2026.pdf?url';
</script>

<section id="contact" class="section section-alt">
  <div class="container">
    <div class="contact-wrap reveal" use:reveal>
      <span class="section-label"><Icon name="mail" size={14} stroke="var(--accent)" /> {app.t.contact.label}</span>
      <h2 class="contact-title">
        {app.t.contact.title1} <span class="gradient-text">{app.t.contact.title2}</span>
      </h2>
      <p class="contact-sub">{app.t.contact.sub}</p>

      <div class="channels">
        {#each channels as c}
          <a class="channel glass-card" href={c.href} target="_blank" rel="noopener noreferrer">
            <span class="channel-icon"><Icon name={c.icon} size={18} stroke="var(--accent2)" /></span>
            <span class="channel-text">
              <span class="channel-label">{c.label}</span>
              <span class="channel-value">{c.value}</span>
            </span>
            <span class="channel-arrow"><Icon name="arrowUpRight" size={16} stroke="var(--muted)" /></span>
          </a>
        {/each}
      </div>

      <div class="cv-buttons">
        <a class="btn btn-primary" href={cvEnUrl} download="Amauri_CV_2026_EN.pdf">
          <Icon name="download" size={18} stroke="var(--bg)" /> {app.t.contact.cvEn}
        </a>
        <a class="btn btn-ghost" href={cvEsUrl} download="Amauri_CV_2026.pdf">
          <Icon name="download" size={18} stroke="var(--text)" /> {app.t.contact.cvEs}
        </a>
      </div>
    </div>
  </div>

  <footer class="footer">
    <div class="container footer-inner">
      <span>✦ Amauri Rodriguez Santos</span>
      <span>{app.t.contact.footer} · {new Date().getFullYear()}</span>
    </div>
  </footer>
</section>

<style>
  .section-alt { background: var(--bg2); padding-bottom: 0; }
  .contact-wrap { text-align: center; max-width: 720px; margin: 0 auto; }
  .contact-wrap .section-label { justify-content: center; }

  .contact-title {
    font-size: clamp(2rem, 6vw, 3.4rem);
    font-weight: 800;
    margin-bottom: 1rem;
  }
  .contact-sub {
    color: var(--muted);
    max-width: 46ch;
    margin: 0 auto 2.6rem;
  }

  .channels {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
    margin-bottom: 2.6rem;
    text-align: left;
  }
  .channel {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 1.1rem 1.3rem;
    transition: transform 0.25s ease, border-color 0.25s ease;
  }
  .channel:hover { transform: translateY(-4px); border-color: var(--border-accent); }
  .channel:hover .channel-arrow { transform: translate(2px, -2px); }
  .channel-icon {
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(167, 139, 250, 0.08);
    border: 1px solid rgba(167, 139, 250, 0.2);
  }
  .channel-text { display: flex; flex-direction: column; }
  .channel-label { font-family: var(--font-mono); font-size: 0.7rem; color: var(--muted); }
  .channel-value { font-size: 0.95rem; font-weight: 500; }
  .channel-arrow { margin-left: auto; transition: transform 0.2s ease; }

  .cv-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.9rem;
    justify-content: center;
  }
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    font-family: var(--font-mono);
    font-size: 0.85rem;
    padding: 0.85rem 1.4rem;
    border-radius: 100px;
    cursor: pointer;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    border: 1px solid transparent;
  }
  .btn-primary { background: var(--text); color: var(--bg); font-weight: 700; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 12px 30px rgba(232, 232, 240, 0.15); }
  .btn-ghost { background: var(--surface); border-color: var(--border); color: var(--text); }
  .btn-ghost:hover { border-color: var(--border-accent); transform: translateY(-2px); }

  .footer {
    margin-top: 5rem;
    border-top: 1px solid var(--border);
    padding-block: 1.6rem;
  }
  .footer-inner {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 0.5rem;
    font-family: var(--font-mono);
    font-size: 0.72rem;
    color: var(--muted);
  }

  @media (max-width: 600px) {
    .channels { grid-template-columns: 1fr; }
  }
</style>
