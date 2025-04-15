import { OPENWEATHER_API_KEY } from './config.js'

const BASE = 'https://api.openweathermap.org/data/2.5'

function handleResponse(res){
  if(!res.ok){
    return res.json().then(js=>{throw new Error(js.message || res.statusText)})
  }
  return res.json()
}

export async function fetchCurrentByCity(city){
  const q = encodeURIComponent(city)
  const url = `${BASE}/weather?q=${q}&units=metric&appid=${OPENWEATHER_API_KEY}&lang=es`
  const res = await fetch(url)
  return handleResponse(res)
}

export async function fetchForecastByCity(city){
  const q = encodeURIComponent(city)
  // 5-day forecast in 3-hour steps
  const url = `${BASE}/forecast?q=${q}&units=metric&appid=${OPENWEATHER_API_KEY}&lang=es`
  const res = await fetch(url)
  return handleResponse(res)
}
