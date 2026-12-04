import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_SITE_URL } = loadEnv(mode, process.cwd())
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  const siteUrl = VITE_SITE_URL || (vercelHost && `https://${vercelHost}`)
  const shareImage = siteUrl
    ? new URL('meta.png', `${siteUrl.replace(/\/+$/, '')}/`).href
    : './meta.png'

  return {
    plugins: [
      react(),
      {
        name: 'share-image',
        transformIndexHtml(html) {
          return html.replaceAll('__SHARE_IMAGE_URL__', shareImage)
        },
      },
    ],
  }
})
