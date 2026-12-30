import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/setupTests.ts'],
    // The form-heavy AdminPage tests type long strings key by key and can
    // exceed Vitest's 5s default on a loaded machine without being broken.
    testTimeout: 15_000,
  },
})
