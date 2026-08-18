import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://Daniela24022.github.io', // Reemplaza 'daniela-ocando' con tu usuario de GitHub
  base: '/daniela-ocando-portfolio',        // Debe coincidir exacto con el nombre de tu repositorio
  vite: {
    plugins: [tailwindcss()]
  }
});