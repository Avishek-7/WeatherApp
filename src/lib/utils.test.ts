import { describe, expect, it } from 'vitest'
import { formatTemperature, getIconUrl } from './utils'

describe('utils', () => {
  it('formats temperature in Celsius with degree symbol', () => {
    expect(formatTemperature(20)).toBe('20°C')
    expect(formatTemperature(20.4)).toBe('20°C')
    expect(formatTemperature(20.5)).toBe('21°C')
  })

  it('builds openweathermap icon URL', () => {
    expect(getIconUrl('10d')).toBe('https://openweathermap.org/img/wn/10d@2x.png')
  })
})
