import { describe, expect, it } from 'vitest'
import { findPreset, getPresetRange, orderRange } from './dateRanges'

const TODAY = new Date(2026, 2, 16)

describe('zakresy dat raportów', () => {
  it.each([
    ['ten-miesiac', '2026-03-01', '2026-03-16'],
    ['ostatnie-3-miesiace', '2026-01-01', '2026-03-16'],
    ['ostatnie-12-miesiecy', '2025-04-01', '2026-03-16'],
    ['ten-rok', '2026-01-01', '2026-03-16'],
    ['poprzedni-rok', '2025-01-01', '2025-12-31'],
  ] as const)('%s', (preset, from, to) => {
    expect(getPresetRange(preset, TODAY)).toEqual({ from, to })
  })

  it('rozpoznaje gotowy zakres po datach', () => {
    expect(findPreset({ from: '2025-01-01', to: '2025-12-31' }, TODAY)).toBe('poprzedni-rok')
    expect(findPreset({ from: '2025-01-02', to: '2025-12-31' }, TODAY)).toBeUndefined()
  })

  it('układa zamienione daty', () => {
    expect(orderRange({ from: '2026-03-01', to: '2026-01-01' })).toEqual({
      from: '2026-01-01',
      to: '2026-03-01',
    })
  })
})
