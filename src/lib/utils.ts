export function formatTemperature(celsius: number): string {
  const rounded = Math.round(celsius)
  return `${rounded}°C`
}

export function getIconUrl(icon: string): string {
  return `https://openweathermap.org/img/wn/${icon}@2x.png`
}
