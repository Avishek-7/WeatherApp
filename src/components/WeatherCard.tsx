import type { WeatherData } from '../lib/types'
import { formatTemperature, getIconUrl } from '../lib/utils'
import { ThermometerIcon, DropletIcon, WindIcon } from './Icons'

type Props = {
  data: WeatherData
}

export function WeatherCard({ data }: Props) {
  const { name, sys, main, weather, wind } = data
  const w = weather[0]

  return (
    <section className="card">
      <div className="flex items-center gap-5">
        <div className="shrink-0 h-16 w-16 rounded-full bg-gradient-to-br from-orange-400 to-rose-500 p-[2px]">
          <div className="h-full w-full rounded-full bg-slate-900/90 grid place-items-center">
            {w?.icon ? (
              <img src={getIconUrl(w.icon)} alt={w.description} className="h-10 w-10" />
            ) : null}
          </div>
        </div>
        <div>
          <h2 className="text-xl font-semibold">
            {name}{sys?.country ? `, ${sys.country}` : ''}
          </h2>
          <p className="text-slate-300 capitalize">{w?.description}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="metric">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <ThermometerIcon className="h-4 w-4" /> Temperature
          </div>
          <div className="mt-1 text-lg font-semibold">{formatTemperature(main.temp)}</div>
        </div>

        <div className="metric">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <ThermometerIcon className="h-4 w-4" /> Feels like
          </div>
          <div className="mt-1 text-lg font-semibold">{formatTemperature(main.feels_like)}</div>
        </div>

        {typeof main.humidity === 'number' && (
          <div className="metric">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <DropletIcon className="h-4 w-4" /> Humidity
            </div>
            <div className="mt-1 text-lg font-semibold">{main.humidity}%</div>
          </div>
        )}

        {typeof wind?.speed === 'number' && (
          <div className="metric">
            <div className="flex items-center gap-2 text-sm text-slate-400">
              <WindIcon className="h-4 w-4" /> Wind
            </div>
            <div className="mt-1 text-lg font-semibold">{Math.round(wind.speed)} m/s</div>
          </div>
        )}
      </div>
    </section>
  )}
