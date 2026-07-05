import { defineConfig } from 'vitest/config'
import path from 'path'

export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      '@installed': path.resolve(__dirname, 'installed_modules')
    }
  },
  test: {
    include: ['src/**/*.test.ts']
  }
})
