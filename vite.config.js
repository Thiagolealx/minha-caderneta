import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false, // registramos manualmente em main.jsx via virtual:pwa-register
      workbox: {
        // Garante que o SW novo assuma o controle imediatamente,
        // evitando telas presas em versão antiga após deploy.
        clientsClaim: true,
        skipWaiting: true,
        cleanupOutdatedCaches: true,
        globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2,mp3}'],
      },
      manifest: {
        name: 'Minha Caderneta',
        short_name: 'Caderneta',
        description: 'Caderneta digital de tarefas e agenda, com lembretes e alarmes.',
        theme_color: '#23504C',
        background_color: '#F6F1E2',
        display: 'standalone',
        start_url: '/',
        scope: '/',
        orientation: 'portrait',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      devOptions: {
        enabled: false,
      },
    }),
  ],
})
