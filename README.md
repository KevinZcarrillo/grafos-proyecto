# GeoRutas GraphGPS - Constructor de Grafos

**Plataforma web interactiva para construir, visualizar y analizar grafos utilizando algoritmos clásicos de optimización.**

> **Versión 1.0** - Constructor de grafos sin mapa. Implementación completa de Dijkstra, Prim y Kruskal con interfaz visual intuitiva.

## 🎯 Descripción

GeoRutas GraphGPS es una aplicación educativa y práctica para:
- Construir grafos manualmente o generar grafos aleatorios
- Visualizar grafos en tiempo real usando Canvas HTML5
- Ejecutar algoritmos de optimización (Dijkstra, Prim, Kruskal)
- Experimentar con diferentes criterios de optimización
- Importar/Exportar grafos en formato JSON

## ✨ Características

### Construcción de Grafos
- ✅ Crear nodos individuales con propiedades (ID, nombre, tipo, ubicación)
- ✅ Crear aristas entre nodos con pesos múltiples (distancia, tiempo, costo)
- ✅ Generar grafos aleatorios configurables
- ✅ Eliminar nodos y aristas individuales
- ✅ Visualización en tiempo real en canvas

### Análisis Algorítmico
- ✅ **Dijkstra**: Encuentra la ruta más corta entre dos nodos
- ✅ **Prim**: Construye árbol de expansión mínima
- ✅ **Kruskal**: Construye árbol de expansión mínima por ordenamiento

### Criterios de Optimización
- 📏 Distancia (km)
- ⏱️ Tiempo (minutos)
- 💰 Costo (unidades)

### Importación/Exportación
- 📥 Cargar grafos desde archivos JSON
- 📤 Descargar grafo actual como JSON
- 💾 Persistencia en SQLite

## 🏗️ Stack Tecnológico

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web
- **SQLite** - Base de datos (better-sqlite3)

### Frontend
- **HTML5** - Markup semántico
- **CSS3** - Diseño responsive (Grid, Flexbox)
- **JavaScript ES6+** - Lógica modular
- **Canvas HTML5** - Renderización de grafos
- **Material Symbols** - Iconografía

### Algoritmos
- **Dijkstra** - Ruta más corta: O((V+E) log V)
- **Prim** - MST: O((V+E) log V)
- **Kruskal** - MST: O(E log E)

## 📦 Instalación

### Requisitos Previos
- Node.js v16 o superior
- NPM v7 o superior

### Pasos

```bash
# 1. Clonar o descargar el proyecto
cd georutas-graphgps-zacatecas

# 2. Instalar dependencias
npm install

# 3. Inicializar base de datos
npm run init-db

# 4. Iniciar servidor de desarrollo
npm run dev

# 5. Abrir en navegador
# http://localhost:3000
```

## 🎮 Uso Básico

### 1. Crear un Grafo

**Opción A: Manual**
```
1. Click en "Crear nodo"
2. Ingresar: ID, nombre, tipo (origin/destination/waypoint)
3. Repetir para cada nodo
4. Click en "Crear arista"
5. Seleccionar nodos y pesos
6. Repetir para cada arista
```

**Opción B: Automático**
```
1. Cantidad de nodos: 5-10
2. Densidad: 0.4-0.7
3. Click "Generar grafo"
```

### 2. Analizar

```
1. Seleccionar nodo origen (verde)
2. Seleccionar nodo destino (rojo) - solo para Dijkstra
3. Elegir algoritmo (Dijkstra/Prim/Kruskal)
4. Elegir criterio (Distancia/Tiempo/Costo)
5. Click "Ejecutar"
6. Ver resultado resaltado y métricas
```

### 3. Guardar

```
Exportar:  Click [↓] → Se descarga JSON
Importar:  Click [↑] → Seleccionar archivo JSON
```

## 📚 Documentación

| Documento | Descripción |
|-----------|-------------|
| [SETUP.md](./SETUP.md) | Instrucciones de instalación y configuración |
| [QUICK_REFERENCE.md](./QUICK_REFERENCE.md) | Referencia rápida de comandos y uso |
| [GRAPH_BUILDER_README.md](./GRAPH_BUILDER_README.md) | Descripción detallada de características |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Diagramas de arquitectura y flujos |
| [TESTING_GUIDE.md](./TESTING_GUIDE.md) | Guía completa de pruebas (13 casos) |

## 📁 Estructura del Proyecto

```
georutas-graphgps-zacatecas/
├── public/                    # Frontend
│   ├── index.html            # Interfaz principal
│   ├── css/
│   │   └── styles.css        # Estilos (actualizado)
│   ├── js/
│   │   ├── app.js            # Lógica principal
│   │   ├── state.js          # Gestión de estado
│   │   ├── ui.js             # Renderización canvas
│   │   └── api.js            # Cliente HTTP
│   ├── img/
│   │   └── logo.svg
│   └── favicon.ico
│
├── controllers/               # Controladores Express
│   ├── graph.controller.js
│   ├── algorithm.controller.js
│   └── history.controller.js
│
├── routes/                    # Rutas de API
│   ├── graph.routes.js
│   ├── algorithm.routes.js
│   └── history.routes.js
│
├── algorithms/                # Implementación de algoritmos
│   ├── dijkstra.js           # Ruta más corta
│   ├── prim.js               # MST
│   └── kruskal.js            # MST
│
├── services/                  # Lógica de negocio
│   ├── graph.service.js
│   ├── algorithm.service.js
│   └── history.service.js
│
├── models/                    # Modelos de datos
│   ├── graph.model.js
│   └── history.model.js
│
├── database/                  # Base de datos
│   ├── init-db.js            # Script de inicialización
│   ├── schema.sql            # Esquema
│   └── seed.sql              # Datos iniciales
│
├── middleware/                # Middleware Express
│   ├── errorHandler.js
│   ├── notFound.js
│   └── validateRequest.js
│
├── utils/                     # Utilidades
│   └── graphUtils.js
│
├── examples/                  # Ejemplos
│   ├── sample-graph.json
│   └── demo-graph.json        # Nuevo
│
├── app.js                     # Entrada de aplicación
├── package.json
├── .env.example
├── README.md                  # Este archivo
├── SETUP.md                   # Guía de instalación
├── QUICK_REFERENCE.md         # Referencia rápida
├── GRAPH_BUILDER_README.md    # Features detalladas
├── ARCHITECTURE.md            # Arquitectura
└── TESTING_GUIDE.md           # Pruebas
```

## 🚀 Scripts Disponibles

```bash
npm start              # Iniciar servidor en producción
npm run dev           # Iniciar con nodemon (desarrollo)
npm run init-db       # Recrear base de datos desde cero
npm test              # Ejecutar pruebas
```

## 📊 Ejemplo de Uso: Encontrar Ruta Óptima

```javascript
// Entrada
{
  algorithm: 'dijkstra',
  originId: 'A',
  destinationId: 'E',
  weightKey: 'distance'
}

// Proceso
// A (dist: 0)
//  → B (dist: 5)
//   → C (dist: 8)
//    → E (dist: 11) ✓ ÓPTIMA

// Salida
{
  path: ['A', 'B', 'C', 'E'],
  totalCost: 11,
  algorithm: 'dijkstra',
  executionMs: 1.23
}
```

## 🎨 Paleta de Colores

```
Origen      🟢 #059669 (Verde)
Destino     🔴 #dc2626 (Rojo)
Intermedio  ⚫ #6b7280 (Gris)
Seleccionado 🔵 #2563eb (Azul)
En Ruta     ━━ #2563eb (Azul)
```

## 🔗 API Endpoints

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/api/graph` | Obtener grafo actual |
| `POST` | `/api/graph/import` | Importar grafo |
| `POST` | `/api/algorithms/run` | Ejecutar algoritmo |
| `GET` | `/api/history` | Historial de ejecuciones |
| `DELETE` | `/api/history` | Limpiar historial |

## 📋 Formato JSON

### Estructura Mínima
```json
{
  "nodes": [
    { "id": "A", "name": "Punto A", "lat": 0, "lng": 0 }
  ],
  "edges": [
    { "id": "AB", "sourceId": "A", "targetId": "B", "distance": 5 }
  ]
}
```

### Estructura Completa
```json
{
  "nodes": [
    {
      "id": "A",
      "name": "Inicio",
      "lat": 22.7709,
      "lng": -102.5833,
      "type": "origin",
      "description": "Punto de partida"
    }
  ],
  "edges": [
    {
      "id": "AB",
      "sourceId": "A",
      "targetId": "B",
      "distance": 1.5,
      "time": 3.0,
      "cost": 10.0,
      "bidirectional": 1,
      "label": "A-B"
    }
  ]
}
```

## 🧪 Pruebas

Se incluye una guía completa de pruebas en [TESTING_GUIDE.md](./TESTING_GUIDE.md) con 13 casos de prueba detallados:

- ✅ Crear grafo manual
- ✅ Generar grafo aleatorio
- ✅ Ejecutar Dijkstra
- ✅ Ejecutar Prim
- ✅ Ejecutar Kruskal
- ✅ Exportar/Importar JSON
- ✅ Cambiar criterios
- ✅ Visualización
- Y más...

## 🎓 Conceptos

### Dijkstra
Encuentra la ruta de menor costo entre un nodo origen y un nodo destino.
- **Complejidad**: O((V+E) log V)
- **Uso**: Navegación GPS, enrutamiento de paquetes

### Prim
Construye un árbol de expansión mínima comenzando desde un nodo.
- **Complejidad**: O((V+E) log V)
- **Uso**: Diseño de redes, telecomunicaciones

### Kruskal
Construye un árbol de expansión mínima ordenando todas las aristas.
- **Complejidad**: O(E log E)
- **Uso**: Redes eléctricas, conexiones de ferrocarril

## 🔍 Troubleshooting

### El servidor no inicia
```bash
# Verificar Node.js
node --version

# Instalar dependencias
npm install

# Inicializar BD
npm run init-db
```

### Puerto 3000 en uso
```bash
# Cambiar puerto en app.js o usar diferente:
PORT=3001 npm start
```

### JSON inválido al importar
- Verificar que el archivo tenga `nodes` y `edges`
- Validar IDs únicos
- Revisar estructura completa

## 📱 Dispositivos

✅ Desktop (Recomendado 1920x1080+)
✅ Tablet
⚠️ Móvil (Interfaz adaptada)

## 🌐 Navegadores

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+

## 📝 Cambios en esta Versión

### v1.0 (Actual)
- ✅ Interfaz sin mapa (constructor de grafos)
- ✅ Canvas HTML5 para visualización
- ✅ Creación manual de nodos/aristas
- ✅ Generación automática de grafos
- ✅ Implementación de 3 algoritmos
- ✅ Sistema de notificaciones
- ✅ Import/Export JSON

### v0.1 (Anterior)
- Interfaz con mapa Leaflet
- Ubicaciones basadas en Zacatecas, México
- Selección de nodos desde mapa

## 📞 Soporte

Para reportar bugs o sugerencias, contactar al equipo de desarrollo.

## 📄 Licencia

MIT

## 👨‍💻 Autor

Proyecto educativo para demostración de algoritmos de grafos.

---

**Última actualización**: Junio 2026  
**Versión**: 1.0  
**Estado**: ✅ Producción

## Ejecución en modo producción local

```bash
npm start
```

## Pruebas de algoritmos

```bash
npm test
```

## Formato para importar grafo JSON

```json
{
  "nodes": [
    { "id": "A", "name": "Nodo A", "lat": 22.77, "lng": -102.58, "type": "waypoint", "description": "Punto A" },
    { "id": "B", "name": "Nodo B", "lat": 22.76, "lng": -102.56, "type": "waypoint", "description": "Punto B" }
  ],
  "edges": [
    { "id": "AB", "sourceId": "A", "targetId": "B", "distance": 1.4, "time": 4.2, "cost": 2.0, "bidirectional": 1, "label": "A-B" }
  ]
}
```

## Estructura

```text
georutas-graphgps/
├── app.js
├── package.json
├── config/
├── database/
├── routes/
├── controllers/
├── services/
├── models/
├── middleware/
├── algorithms/
├── utils/
├── public/
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── img/
├── tests/
└── docs/
```

## Preparación para Linux

1. Instalar Node.js LTS.
2. Copiar el proyecto al servidor.
3. Ejecutar `npm install`.
4. Crear `.env` basado en `.env.example`.
5. Inicializar base de datos con `npm run init-db`.
6. Ejecutar con `npm start` o mediante PM2:

```bash
pm2 start app.js --name georutas-graphgps
pm2 save
```
