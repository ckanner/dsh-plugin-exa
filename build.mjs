import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { writeFileSync, readFileSync } from 'node:fs'

// Verify before extraction. Never install or execute the old host peer dependencies.
const url = 'https://registry.npmjs.org/@deepseek-ai/dsh-web-search-exa/-/dsh-web-search-exa-0.2.2-rc.1.tgz'
const integrity = '6zzcIVidKjNd7uVXBhtWUsvUg9ltLp7B/nqHjb+dZsp8TKjGZ80WI+jKGYE4YSy8SnfzyyM7TzVZVLrjA5o0wg=='
const archive = execFileSync('curl', ['-fsS', '--retry', '2', url])
if (createHash('sha512').update(archive).digest('base64') !== integrity) throw Error('Unexpected upstream archive')
const extract = file => execFileSync('tar', ['-xzOf', '-', 'package/' + file], { input: archive })
if (extract('LICENSE').toString().trim() !== readFileSync('LICENSE', 'utf8').trim()) throw Error('License mismatch')
execFileSync('tar', ['-xzf', '-', '--strip-components', '1', 'package/lib/types', 'package/locale'], { input: archive })
writeFileSync('index.js', extract('lib/index.js'))
