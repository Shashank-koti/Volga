import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

const tailwindEntry = 'virtual:volga-tailwind.css'
const resolvedTailwindEntry = '\0volga-tailwind.css'

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'volga-tailwind-entry',
      resolveId(id) {
        if (id === tailwindEntry) return resolvedTailwindEntry
      },
      load(id) {
        if (id === resolvedTailwindEntry) {
          return '@tailwind base;\n@tailwind components;\n@tailwind utilities;'
        }
      },
    },
  ],
})
