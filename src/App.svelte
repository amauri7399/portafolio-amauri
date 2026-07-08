<script>
  import Navbar from './lib/components/Navbar.svelte';
  import Hero from './lib/components/Hero.svelte';
  import About from './lib/components/About.svelte';
  import Projects from './lib/components/Projects.svelte';
  import AIWorkflow from './lib/components/AIWorkflow.svelte';
  import TechStack from './lib/components/TechStack.svelte';
  import Experience from './lib/components/Experience.svelte';
  import Contact from './lib/components/Contact.svelte';
  import CustomCursor from './lib/components/CustomCursor.svelte';
  import ScrollAccents from './lib/components/ScrollAccents.svelte';
  import SectionMarquee from './lib/components/SectionMarquee.svelte';
  import { app } from './lib/store.svelte.js';

  // reflect theme + language on <html> for global CSS and a11y
  $effect(() => {
    document.documentElement.setAttribute('data-theme', app.theme);
    document.documentElement.setAttribute('lang', app.lang);
  });
</script>

<CustomCursor />
<Navbar />

<main>
  <ScrollAccents />
  <Hero />
  <About />
  <SectionMarquee variant="craft" dir="left" />
  <Projects />
  <AIWorkflow />
  <SectionMarquee variant="impact" dir="right" />
  <TechStack />
  <Experience />
  <Contact />
</main>

<style>
  main {
    position: relative;
  }
</style>
