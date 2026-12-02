import { existsSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { defineConfig } from 'vitest/config'

// Dates like `finished` follow the local time zone; tests pin one so they pass on any machine.
process.env.TZ = 'America/New_York'

// The Grimoire reader tests seed a real graph through the `grim` CLI. Where it isn't installed (CI), they're left out, and said so.
const GRIM_TESTS = 'src/server/grimoire.read.test.ts'
const hasGrim = existsSync(process.env.GRIM_BIN || join(homedir(), '.local/bin/grim'))
if (!hasGrim) console.warn(`grim not found: skipping ${GRIM_TESTS}`)

// Client test files start with `// @vitest-environment jsdom`.
export default defineConfig({
  test: {
    globals: true,
    // Grimoire tests run many real `grim` calls; a busy machine can push one past the 5s default.
    testTimeout: 30_000,
    hookTimeout: 30_000,
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx', 'scripts/**/*.test.ts'],
    exclude: hasGrim ? [] : [GRIM_TESTS],
  },
})
