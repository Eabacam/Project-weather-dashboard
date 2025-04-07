# Weather Dashboard:

Dashboard del clima minimal y profesional construido con JavaScript (vanilla), HTML5 y CSS3. Consume la API pública de OpenWeatherMap para mostrar el clima actual y un pronóstico de 5 días. Está pensado para demostrar habilidades en consumo de APIs, UX/UI moderno y JavaScript puro.

## Características:

Búsqueda de clima por ciudad (actual + pronóstico 5 días).
Guardar/gestionar ciudades favoritas (LocalStorage).
Diseño responsive y accesible.
Loading states y manejo de errores.
Documentación de endpoints y diagrama de arquitectura.

## Tech stack:

JavaScript (ES6+) sin frameworks.
HTML5 + CSS3 (Flexbox / Grid).
OpenWeatherMap API.
LocalStorage para persistencia local.

## Estructura del proyecto:

`index.html` — entrada principal.
`src/css/styles.css` — estilos.
`src/js/app.js` — lógica principal (módulo ES).
`src/js/api.js` — envoltorio de llamadas API.
`src/js/storage.js` — helpers de LocalStorage para favoritos.
`src/js/config.example.js` — plantilla de configuración (no subir `config.js` con key).
`docs/ENDPOINTS.md` — endpoints usados y parámetros.
`docs/ARCHITECTURE.md` — diagrama y explicación.

## Instalación y uso:

### Obtener la API key de OpenWeatherMap:

Ve a https://openweathermap.org/ y haz clic en **Sign Up** (Registrarse).
Completa el formulario de registro con tu email.
Verifica tu email y haz login en OpenWeatherMap.
Ve a tu perfil → **API keys** (o directamente a https://openweathermap.org/api_keys).
Copia la API key que aparece (ejemplo: `abc123def456...`).

**Importante:** La API key puede tardar entre 10 minutos y 2 horas en activarse
   Verifica que el estado sea **"Active"** antes de usarla
   Si aparece como "Inactive", espera unos minutos y recarga la página.

### Configurar la API key en el proyecto:

Abre la carpeta `project-weather-dashboard`.
Ve a `src/js/` y localiza el archivo `config.example.js`.
Crea una copia de ese archivo y renómbrala a `config.js`.
Abre `config.js` y pega tu API key:

```javascript
export const OPENWEATHER_API_KEY = 'TU_API_KEY_AQUI';
```

**Nota:** El archivo `config.js` NO debe subirse a Git (ya está en `.gitignore`).

### Iniciar el servidor local:

**IMPORTANTE:** No abras `index.html` directamente porque los módulos ES6 no funcionan en navegador.

**Con Python:**
```bash
python -m http.server 8000
```

**Con Node.js:**
```bash
npx http-server -p 8000
```

# ##########################################################
Luego abre en tu navegador: **http://localhost:8000**    
# ##########################################################

### Usar la aplicación:

Escribe el nombre de una ciudad (ej: "Madrid", "London", "New York").
Haz clic en **Buscar**.
Guarda tus ciudades favoritas para acceso rápido.

### Solución de problemas:

**Error "Invalid API key":**
La API key aún no está activa: espera 10-30 minutos.
Verifica que copiaste la key completa sin espacios.
Comprueba el estado en https://openweathermap.org/api_keys

**Prueba tu API key directamente:**
```
https://api.openweathermap.org/data/2.5/weather?q=Madrid&appid=TU_API_KEY
```
Si funciona, verás datos JSON del clima.

## Diagrama de arquitectura:

Ver `docs/ARCHITECTURE.md` para el diagrama y explicación breve.

## Endpoints:

Ver `docs/ENDPOINTS.md` para detalles de los endpoints y parámetros usados.

## Persistencia de datos:

La aplicación usa **LocalStorage** del navegador para guardar las ciudades favoritas. No requiere base de datos externa.

## Licencia:

MIT
