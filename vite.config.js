import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('three-core') &&
            !dep.includes('r3f-drei') &&
            !dep.includes('HeroScene'),
        ),
    },
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'three-core',
              test: /[\\/]node_modules[\\/]three[\\/]/,
              priority: 30,
            },
            {
              name: 'r3f-drei',
              test: /[\\/]node_modules[\\/](@react-three|three-stdlib|maath|suspend-react|react-use-measure|its-fine|zustand)[\\/]/,
              priority: 25,
            },
            {
              name: 'react-vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler)[\\/]/,
              priority: 25,
            },
            {
              name: 'gsap-vendor',
              test: /[\\/]node_modules[\\/](gsap|@gsap)[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
