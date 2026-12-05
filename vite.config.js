import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { resolve } from 'path'
import { fileURLToPath } from 'url'

const root = fileURLToPath(new URL('./src', import.meta.url))

// Serves api/ask.js during `npm run dev` / `npm run preview`, so SonamAI works
// locally with the same code that Vercel runs in production. Server-only env
// vars from .env are loaded into process.env here and never reach the bundle.
const localApi = () => ({
  name: 'sonamos-local-api',
  configureServer(server) {
    Object.assign(process.env, { ...loadEnv(server.config.mode, process.cwd(), ''), ...process.env })
    server.middlewares.use('/api/ask', async (req, res) => {
      try {
        const mod = await server.ssrLoadModule('/api/ask.js')
        await mod.default(req, res)
      } catch (error) {
        server.config.logger.error(String(error?.stack || error))
        res.statusCode = 500
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ error: 'server', message: 'SonamAI hit an unexpected server error.' }))
      }
    })
  },
})

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    localApi(),
  ],
  resolve: {
    alias: {
      '#components': resolve(root, 'components'),
      '#constants': resolve(root, 'constants'),
      '#store': resolve(root, 'store'),
      '#hoc': resolve(root, 'hoc'),
      '#windows': resolve(root, 'windows'),
    },
  },
})
