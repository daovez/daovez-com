import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
export default defineConfig({ site: 'https://daovez.com', vite: { plugins: [tailwindcss()] } });
