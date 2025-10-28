import { useEffect, useState } from 'react'

type Props = {
  open: boolean
  onClose: () => void
}

export function ApiKeyDialog({ open, onClose }: Props) {
  const [key, setKey] = useState('')

  useEffect(() => {
    if (open) {
      const saved = localStorage.getItem('owm_api_key') || ''
      setKey(saved)
    }
  }, [open])

  const save = () => {
    const trimmed = key.trim()
    if (trimmed) {
      localStorage.setItem('owm_api_key', trimmed)
    } else {
      localStorage.removeItem('owm_api_key')
    }
    onClose()
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative card w-full max-w-md">
        <h3 className="text-lg font-semibold">OpenWeatherMap API Key</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Enter your API key. You can create one at openweathermap.org. This key is saved in your browser only.
        </p>
        <input
          type="text"
          className="input mt-4"
          placeholder="VITE_OWM_API_KEY"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        <div className="mt-4 flex justify-end gap-2">
          <button className="btn bg-slate-200 text-slate-900 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600" onClick={onClose}>Cancel</button>
          <button className="btn" onClick={save}>Save</button>
        </div>
      </div>
    </div>
  )
}
