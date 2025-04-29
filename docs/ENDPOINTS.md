# Endpoints usados:

Este proyecto usa la API pública de OpenWeatherMap. A continuación se documentan los endpoints (v2.5) utilizados y parámetros relevantes.

Current Weather Data:

Endpoint: `GET https://api.openweathermap.org/data/2.5/weather`
Parámetros relevantes:
  `q` — ciudad (por ejemplo: `Madrid,ES`).
  `appid` — API key.
  `units=metric` — sistema métrico: temperatura en Celsius (°C), velocidad en m/s.
  `lang=es` — idioma español para descripciones del clima.

Ejemplo de uso:
 
```
GET /data/2.5/weather?q=Madrid,ES&units=metric&appid={API_KEY}&lang=es
```

5-day / 3-hour forecast:

Endpoint: `GET https://api.openweathermap.org/data/2.5/forecast`
La API devuelve puntos cada 3 horas durante 5 días pero en la UI se selecciona un solo punto representativo por día por simplicidad (más limpio, fácil de entender, mejor UX).

Ejemplo de uso:

```
GET /data/2.5/forecast?q=Madrid,ES&units=metric&appid={API_KEY}&lang=es
```

Notas:

La API gratuita tiene límites de peticiones. Para este caso la clave gratuita sería suficiente.
En producción la API key debe guardarse en servidor o variables de entorno, aquí se usa en cliente para facilitar la demostración.
