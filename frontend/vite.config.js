import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // We can use proxy to solve cros error. But this solution will only work in development environment.

  // server: {
  //   proxy: {
  //     "/api": {
  //       target: "http://localhost:5000/", // Now remove "http://localhost:5000/" from all fetch.
  //       changeOrigin: true,
  //     },
  //   },
  // },
})
