# Weather App (React + TypeScript + Tailwind)

A simple, responsive weather app. Enter a city to fetch its current weather using the OpenWeatherMap API.

## Screenshot

![Weather App Screenshot](docs/Screenshot%202025-12-30%20at%209.47.39%20PM.png)

## Features

- City input, submit button, and loading state
- Displays temperature (°C), description, humidity, wind, and a weather icon
- Error handling for invalid city, missing/invalid API key, and network issues
- API key from environment or saved locally in the browser
- Responsive Tailwind UI with dark mode support

## Prerequisites

- Node.js 18+ and npm
- An OpenWeatherMap API key (free tier works): https://openweathermap.org/

## Quick start

1) Create an env file

Copy the example and add your API key.

```
cp .env.example .env
# Open .env and set VITE_OWM_API_KEY
```

Note: You can also set the key at runtime via the 🔑 API Key button in the app. The UI-saved key overrides the .env value locally.

2) Install dependencies

```
npm install
```

3) Run the dev server

```
npm run dev
```

4) Build for production (optional)

```
npm run build
npm run preview
```

5) Run tests (optional)

```
npm run test
```

## Project structure

- index.html: App entry
- src/main.tsx: React root
- src/App.tsx: App shell, state, and fetch trigger
- src/components/*: UI components
- src/lib/*: API call, types, and small utilities
- src/styles/index.css: Tailwind entry
- tailwind.config.cjs, postcss.config.cjs: Tailwind & PostCSS config
- .env.example: Example env file for your API key

## Environment variables

- VITE_OWM_API_KEY: Your OpenWeatherMap API key

The app reads the key in this order:
1. LocalStorage entry saved via the UI (key: owm_api_key)
2. import.meta.env.VITE_OWM_API_KEY from your .env

## Submission

Zip the project folder (excluding node_modules) and submit. For example:

```
zip -r WeatherApp.zip . -x "node_modules/*"
```

## Notes

- The app uses units=metric so temperatures are already in Celsius.
- Errors return friendly messages for common cases (401 invalid key, 404 city not found, network errors).
- This project uses Vite with React 18 and TypeScript strict mode.
