import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import test from 'node:test'
const pkg = JSON.parse(readFileSync('package.json'))
test('entry is the upstream implementation', () => {
  assert.equal(createHash('sha256').update(readFileSync(pkg.main)).digest('hex'), '7c5ede8a290017713d11afaed6bca219c9b2a4e814a18b55450936eb8d190fb7')
})
test('bundle registers its own package and includes upstream metadata', () => {
  const patch = readFileSync(pkg.dsh.bundle.patch, 'utf8')
  assert.ok(patch.includes(`name: '${pkg.name}'`))
  assert.ok(patch.includes('id: desktop-web-search-exa'))
  assert.ok(readFileSync(pkg.types, 'utf8').includes('ExaSearchProvider'))
  for (const lang of ['zh', 'en']) JSON.parse(readFileSync(`locale/${lang}.json`))
})
