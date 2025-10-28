import type { WeatherApiResponse } from './types'

const BASE = 'https://api.openweathermap.org/data/2.5/weather'

export async function fetchWeather(city: string, apiKey: string): Promise<WeatherApiResponse> {
  const url = new URL(BASE)
  url.searchParams.set('q', city)
  url.searchParams.set('appid', apiKey)
  url.searchParams.set('units', 'metric')

  let res: Response
  try {
    res = await fetch(url.toString())
  } catch {
    throw new Error('Network error. Check your connection and try again.')
  }

  if (!res.ok) {
    // Try to read error payload, but default to friendly messages
    let detail = ''
    try {
      const j = await res.json()
      if (j?.message) detail = String(j.message)
    } catch {}

    if (res.status === 401) throw new Error('Invalid API key. Update it from the API Key button.')
    if (res.status === 404) throw new Error('City not found. Check the spelling and try again.')
    throw new Error(detail || `Request failed with status ${res.status}`)
  }

  const json = (await res.json()) as WeatherApiResponse
  return json
}
