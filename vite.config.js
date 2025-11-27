import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // * Poner el nombre del repositorio del git-hub/ Nombre del repositorio remoto
  base: "Proyecto_2_Prog_Web_2"
})
