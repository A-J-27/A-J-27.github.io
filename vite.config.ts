import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  server: {
    // Bind IPv4 explicitly: Vite otherwise listens on [::1] only, and
    // "localhost" resolves to 127.0.0.1 first, so browsers fail to connect.
    host: '127.0.0.1',
    port: 3000,
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        outputPath: '.',
        autoSubfolderIndex: true,
        crawlLinks: false,
        filter: (page) => page.path === '/',
        failOnError: true,
      },
    }),
    viteReact(),
  ],
})

export default config
