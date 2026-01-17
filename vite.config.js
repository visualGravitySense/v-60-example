import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/v-60-example/',
  server: {
    port: 3000,
    open: true
  }
})
