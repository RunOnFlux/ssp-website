import { readdirSync, readFileSync, statSync } from 'fs'
import { join } from 'path'
import { describe, expect, it } from 'vitest'
import { RELAY_FORM_CHALLENGE } from './relay'

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap(name => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sourceFiles(path)
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : []
  })
}

describe('relay form challenge', () => {
  it('is a length the relay accepts (10 to 1000 characters)', () => {
    expect(RELAY_FORM_CHALLENGE.length).toBeGreaterThanOrEqual(10)
    expect(RELAY_FORM_CHALLENGE.length).toBeLessThanOrEqual(1000)
  })

  it('is the only challenge any form sends', () => {
    const literal = /['"]x-challenge['"]\s*:\s*['"`]/
    const offenders = sourceFiles(join(process.cwd(), 'src')).filter(file =>
      literal.test(readFileSync(file, 'utf8'))
    )
    expect(offenders).toEqual([])
  })
})
