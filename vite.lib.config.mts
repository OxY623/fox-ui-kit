import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

type PackageManifest = {
  dependencies?: Record<string, string>
  peerDependencies?: Record<string, string>
}

const packageJsonPath = fileURLToPath(new URL('./package.json', import.meta.url))
const packageJson = JSON.parse(
  readFileSync(packageJsonPath, 'utf8'),
) as PackageManifest
const externalPackages = [
  ...Object.keys(packageJson.dependencies ?? {}),
  ...Object.keys(packageJson.peerDependencies ?? {}),
]

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: fileURLToPath(
        new URL('./src/components/index.ts', import.meta.url),
      ),
      formats: ['es', 'cjs'],
      fileName: (format) =>
        format === 'es' ? 'index.mjs' : 'index.cjs',
    },
    outDir: 'dist',
    emptyOutDir: false,
    rolldownOptions: {
      external: (id) =>
        externalPackages.some(
          (packageName) =>
            id === packageName || id.startsWith(`${packageName}/`),
        ),
    },
  },
})
