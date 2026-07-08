import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';

// IMPORTANT for GitHub Pages:
// `base` must match your repository name, e.g. https://<user>.github.io/<repo>/
// If you deploy to a custom domain or to <user>.github.io root, set base to '/'.
export default defineConfig({
  base: '/portafolio-amauri/',
  plugins: [svelte(), tailwindcss()]
});
