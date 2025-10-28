import { useEffect, useMemo, useState } from 'react'
import { SearchForm } from './components/SearchForm'
import { WeatherCard } from './components/WeatherCard'
import { ApiKeyDialog } from './components/ApiKeyDialog'
import { fetchWeather } from './lib/api'
import type { WeatherData } from './lib/types'

export default function App() {
  const [city, setCity] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<WeatherData | null>(null)
  const [showKeyDialog, setShowKeyDialog] = useState(false)

  const envKey = import.meta.env.VITE_OWM_API_KEY as string | undefined
  const savedKey = typeof window !== 'undefined' ? localStorage.getItem('owm_api_key') ?? undefined : undefined
  const apiKey = useMemo(() => savedKey || envKey, [savedKey, envKey])

  useEffect(() => {
    // Restore last searched city for convenience
    const last = localStorage.getItem('last_city')
    if (last) setCity(last)
  }, [])

  const handleSearch = async (q: string) => {
    setError(null)
    setData(null)
    if (!q.trim()) {
      setError('Please enter a city name.')
      return
    }
    if (!apiKey) {
      setError('Missing OpenWeatherMap API key. Click the key button to add one.')
      setShowKeyDialog(true)
      return
    }
    try {
      setLoading(true)
      const result = await fetchWeather(q.trim(), apiKey)
      setData(result)
      localStorage.setItem('last_city', q.trim())
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Failed to fetch weather.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container max-w-2xl py-12">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight title-gradient">Weather App</h1>
        <p className="mt-2 text-sm text-slate-400">Search any city for current conditions</p>
      </header>

      <main className="space-y-6">
        <section className="card">
          <SearchForm
            defaultCity={city}
            onSubmit={handleSearch}
            loading={loading}
          />
          {error && (
            <p className="mt-3 text-sm text-red-600 dark:text-red-400" role="alert">
              {error}
            </p>
          )}
        </section>

        {loading && (
          <section className="card animate-pulse">
            <p>Loading current weather…</p>
          </section>
        )}

        {!loading && data && (
          <WeatherCard data={data} />)
        }
      </main>

      <ApiKeyDialog open={showKeyDialog} onClose={() => setShowKeyDialog(false)} />
    </div>
  )
}
