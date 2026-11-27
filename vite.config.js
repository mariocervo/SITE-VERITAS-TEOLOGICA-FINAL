import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/SITE-VERITAS-TEOLOGICA-FINAL/', // Deve corresponder ao nome do repositório
  plugins: [react()],
})