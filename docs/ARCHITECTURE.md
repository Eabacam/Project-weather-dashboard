
# Arquitectura

El diagrama muestra componentes principales y flujo de datos.

```mermaid
flowchart LR
Browser[Usuario / Navegador]
Browser -->|Busca ciudad| App[Front-end HTML/CSS/JS]
App -->|fetch| OpenWeather[OpenWeatherMap API]
App -->|persist| LocalStorage[LocalStorage favoritas]
OpenWeather -->|JSON| App
LocalStorage -->|JSON| App
classDef cloud fill:#f3f4f6,stroke:#333
class OpenWeather cloud
```


Nota: para ver la vista gráfica del diagrama de flujo: 
Tener la extensión Mermaid y presionar Ctrl + Shift + V.


Aplicación 100% cliente:
El navegador hace peticiones a OpenWeatherMap para obtener clima actual y forecast. Las ciudades favoritas se guardan en LocalStorage. 
