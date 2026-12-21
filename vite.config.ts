import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

function stripStaticFallback(): Plugin {
  return {
    name: 'pmc-strip-static-fallback',
    transformIndexHtml(html) {
      return html.replace(
        /<!--pmc-static-fallback:start-->[\s\S]*?<!--pmc-static-fallback:end-->\s*/g,
        '',
      )
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), stripStaticFallback()],
})
