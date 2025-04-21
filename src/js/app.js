import { fetchCurrentByCity, fetchForecastByCity } from './api.js'
import { loadFavorites, addFavorite, removeFavorite, saveFavorites } from './storage.js'

const el = {
  form: document.getElementById('search-form'),
  input: document.getElementById('city-input'),
  current: document.getElementById('current'),
  forecast: document.getElementById('forecast'),
  favoritesList: document.getElementById('favorites-list'),
}

function showLoader(target){
  target.innerHTML = '<div class="loader" role="status" aria-label="Cargando"></div>'
}

function showError(target, message){
  target.innerHTML = `<div class="card"><strong>Error:</strong> <span class="muted">${message}</span></div>`
}

function renderCurrent(data){
  const html = `
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h2>${data.name}, ${data.sys.country}</h2>
          <div class="muted">${data.weather[0].description}</div>
        </div>
        <div class="temp">${Math.round(data.main.temp)}°C</div>
      </div>
      <div class="controls">
        <button class="btn" id="save-fav">Guardar en favoritas</button>
      </div>
    </div>
  `
  el.current.innerHTML = html
  document.getElementById('save-fav').addEventListener('click', ()=>{
    addFavorite({ id: data.id, name: data.name, country: data.sys.country })
    renderFavorites()
  })
}
 
function groupForecastByDay(list){
  const days = {}
  list.forEach(item=>{
    const d = new Date(item.dt * 1000)
    const day = d.toISOString().slice(0,10)
    if(!days[day]) days[day] = []
    days[day].push(item)
  })
  return days
}

function renderForecast(data){
  // pick each day's midday forecast roughly
  const grouped = groupForecastByDay(data.list)
  const keys = Object.keys(grouped).slice(0,5)
  el.forecast.innerHTML = keys.map(k=>{
    const entries = grouped[k]
    // choose the entry closest to 12:00
    const best = entries.reduce((a,b)=>{
      const ta = Math.abs(new Date(a.dt*1000).getHours() - 12)
      const tb = Math.abs(new Date(b.dt*1000).getHours() - 12)
      return ta < tb ? a : b
    })
    const date = new Date(best.dt * 1000)
    return `
      <article class="forecast-item">
        <div class="muted">${date.toLocaleDateString()}</div>
        <div class="temp">${Math.round(best.main.temp)}°C</div>
        <div class="muted">${best.weather[0].description}</div>
      </article>
    `
  }).join('')
}

function renderFavorites(){
  const list = loadFavorites()
  if(list.length === 0){
    el.favoritesList.innerHTML = '<li class="muted">No hay favoritas guardadas</li>'
    return
  }
  el.favoritesList.innerHTML = list.map(f=>{
    const d = new Date(f.saved_at)
    return `
      <li class="fav-item" data-id="${f.id}">
        <div>
          <div>${f.name}, ${f.country}</div>
          <div class="fav-meta">Guardada: ${d.toLocaleString()}</div>
        </div>
        <div>
          <button class="btn btn-open" data-action="open">Abrir</button>
          <button class="btn btn-remove" data-action="remove">Eliminar</button>
        </div>
      </li>
    `
  }).join('')
  // attach handlers
  el.favoritesList.querySelectorAll('.fav-item').forEach(li=>{
    li.addEventListener('click', (ev)=>{
      const id = parseInt(li.getAttribute('data-id'),10)
      const action = ev.target.getAttribute('data-action')
      const list = loadFavorites()
      const found = list.find(f=>f.id === id)
      if(action === 'open' && found){
        onSearch(found.name)
      }else if(action === 'remove'){
        removeFavorite(id)
        renderFavorites()
      }
    })
  })
}

async function onSearch(query){
  if(!query) return
  el.current.scrollIntoView({behavior:'smooth',block:'start'})
  showLoader(el.current)
  showLoader(el.forecast)
  try{
    const cur = await fetchCurrentByCity(query)
    renderCurrent(cur)
    const f = await fetchForecastByCity(query)
    renderForecast(f)
  }catch(e){
    console.error(e)
    showError(el.current, e.message || 'No se pudo obtener datos')
    el.forecast.innerHTML = ''
  }
}

el.form.addEventListener('submit', (ev)=>{
  ev.preventDefault()
  const q = el.input.value.trim()
  if(!q) return
  onSearch(q)
})

// quick keyboard: Enter on input
el.input.addEventListener('keydown',(e)=>{if(e.key === 'Enter'){el.form.dispatchEvent(new Event('submit',{cancelable:true}))}})

// start: render favorites
renderFavorites()

// Simple UX: try to show a reasonable default city
if(navigator.geolocation){
  // Do not block app; we avoid using location for simplicity. Could implement reverse geocoding here.
}
