import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Pages sirve la app en /craftmeet/, no en la raíz
  base: '/craftmeet/',
})