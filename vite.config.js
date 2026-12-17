import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this repo at https://juanpismata11.github.io/Malagana/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/Malagana/' : '/',
  plugins: [react()],
  server: { port: 5102, strictPort: true },
  preview: { port: 5102 },
}))
