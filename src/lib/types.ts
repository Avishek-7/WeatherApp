export type WeatherApiResponse = {
  name: string
  sys: { country?: string }
  main: {
    temp: number
    feels_like: number
    humidity?: number
  }
  weather: Array<{
    main: string
    description: string
    icon: string
  }>
  wind?: {
    speed?: number
    deg?: number
  }
}

export type WeatherData = WeatherApiResponse
