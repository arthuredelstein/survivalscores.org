import { defineConfig, globalIgnores } from 'eslint/config'
import { defaultFilePatterns, neostandard } from 'neostandard'

export default defineConfig([
  globalIgnores(['build/**']),
  ...neostandard(),
  {
    files: defaultFilePatterns.all,
    rules: {
      camelcase: 'off'
    }
  }
])
