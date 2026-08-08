import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const redirects = path.join(dist, '_redirects')

// Workers SPA routing uses wrangler.toml not_found_handling.
// A catch-all _redirects rule causes deploy error 100324.
if (fs.existsSync(redirects)) {
  fs.unlinkSync(redirects)
  console.log('Removed dist/_redirects (incompatible with Workers SPA assets)')
}
