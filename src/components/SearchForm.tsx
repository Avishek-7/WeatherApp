import { useId, useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { SearchIcon } from './Icons'

type Props = {
  defaultCity?: string
  loading?: boolean
  onSubmit: (query: string) => void
}

export function SearchForm({ defaultCity = '', onSubmit, loading = false }: Props) {
  const [query, setQuery] = useState(defaultCity)
  const id = useId()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    onSubmit(query)
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <div className="input-wrap">
        <label htmlFor={id} className="sr-only">City</label>
  <SearchIcon className="input-icon h-5 w-5" />
        <input
          id={id}
          name="city"
          type="text"
          placeholder="Enter city (e.g., London)"
          value={query}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
          className="input input-leading"
          autoComplete="off"
          disabled={loading}
        />
      </div>
      <button type="submit" className="btn" disabled={loading}>
        {loading ? 'Fetching…' : 'Submit'}
      </button>
    </form>
  )
}
