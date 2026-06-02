# GeoRutas GraphGPS - Constructor de Grafos

## 🎯 Descripción General

Esta es una plataforma web interactiva para construir, visualizar y analizar grafos usando tres algoritmos clásicos: **Dijkstra**, **Prim** y **Kruskal**.

## ✨ Características Principales

### Construcción de Grafos
- ✅ **Crear nodos** manualmente con propiedades personalizadas
- ✅ **Crear aristas** entre nodos con pesos configurables
- ✅ **Generar grafos aleatorios** automáticamente
- ✅ **Visualización en tiempo real** en canvas interactivo
- ✅ **Eliminar elementos** de forma individual

### Gestión de Datos
- ✅ **Exportar grafo** a formato JSON
- ✅ **Importar grafo** desde archivo JSON
- ✅ **Persistencia** en base de datos SQLite

### Análisis Algorítmico
- ✅ **Algoritmo de Dijkstra** - Encuentra la ruta más corta entre dos nodos
- ✅ **Algoritmo de Prim** - Construye árbol de expansión mínima
- ✅ **Algoritmo de Kruskal** - Construye árbol de expansión mínima por ordenamiento
- ✅ **Múltiples criterios** - Optimizar por distancia, tiempo o costo

## 📁 Estructura de Archivos

### Frontend
```
public/
├── index.html           # Interfaz principal (Nueva)
├── css/
│   └── styles.css       # Estilos (Actualizado)
└── js/
    ├── app.js           # Lógica principal (Completamente reescrito)
    ├── api.js           # Cliente API (Sin cambios)
    ├── state.js         # Gestión de estado (Actualizado)
    └── ui.js            # Renderización (Reescrito)
```

### Backend
```
├── app.js               # Aplicación Express
├── algorithms/          # Implementación de algoritmos
│   ├── dijkstra.js      # Ruta más corta
│   ├── prim.js          # MST por Prim
│   └── kruskal.js       # MST por Kruskal
├── controllers/         # Controladores de endpoints
├── routes/              # Rutas de la API
├── services/            # Lógica de negocio
├── models/              # Acceso a datos
└── database/            # Inicialización y esquema
```

## 🚀 Cambios Realizados

### 1. Interfaz de Usuario (UI)
- **Antes**: Mapa interactivo con Leaflet (geografía de Zacatecas)
- **Después**: Constructor de grafos con 3 paneles:
  - Panel izquierdo: Controles de construcción
  - Centro: Canvas para visualizar el grafo
  - Panel derecho: Ejecución de algoritmos

### 2. Visualización del Grafo
- Grafo renderizado en **canvas HTML5**
- Disposición circular de nodos
- **Colores intuitivos**:
  - 🟢 Verde = Nodo origen
  - 🔴 Rojo = Nodo destino
  - ⚫ Gris = Nodo intermedio
  - 🔵 Azul = Nodo seleccionado
- Aristas etiquetadas con pesos
- Resaltado de rutas resultado

### 3. Flujo de Trabajo
1. **Crear nodos** (manual o automático)
2. **Crear aristas** (manual o automático)
3. **Visualizar** grafo en canvas
4. **Seleccionar** nodos de origen/destino
5. **Ejecutar** algoritmo
6. **Ver resultado** resaltado en el grafo

### 4. Importación/Exportación
- Formato JSON estándar
- Compatible con sistemas externos
- Carga inmediata de grafos existentes

## 🛠️ Instalación y Uso

```bash
# 1. Instalar dependencias
npm install

# 2. Inicializar base de datos
npm run init-db

# 3. Iniciar servidor (desarrollo)
npm run dev

# 4. Abrir en navegador
# http://localhost:3000
```

## 📊 Estructura del Grafo

### Nodos
```javascript
{
  "id": "A",                    // Identificador único (requerido)
  "name": "Nodo A",             // Nombre descriptivo
  "lat": 22.7709,              // Latitud (para referencia)
  "lng": -102.5833,            // Longitud (para referencia)
  "type": "origin",            // Tipo: origin, destination, waypoint
  "description": "Descripción"  // Texto adicional
}
```

### Aristas
```javascript
{
  "id": "AB",              // Identificador único
  "sourceId": "A",         // Nodo origen
  "targetId": "B",         // Nodo destino
  "distance": 1.5,         // Peso 1 (usado por defecto)
  "time": 2.0,             // Peso 2 (alternativo)
  "cost": 1.5,             // Peso 3 (alternativo)
  "bidirectional": 1,      // 1=bidireccional, 0=unidireccional
  "label": "A-B"           // Etiqueta visual
}
```

## 🔄 Endpoints API

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/graph` | Obtener grafo actual |
| POST | `/api/graph/import` | Importar nuevo grafo |
| POST | `/api/algorithms/run` | Ejecutar algoritmo |
| GET | `/api/history` | Obtener historial |

## 💾 Base de Datos

La aplicación usa **SQLite** con las siguientes tablas:

### Tabla: nodes
```sql
CREATE TABLE nodes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  lat REAL,
  lng REAL,
  type TEXT,
  description TEXT
);
```

### Tabla: edges
```sql
CREATE TABLE edges (
  id TEXT PRIMARY KEY,
  source_id TEXT,
  target_id TEXT,
  distance REAL,
  time REAL,
  cost REAL,
  bidirectional INTEGER,
  label TEXT
);
```

## 🎓 Ejemplos de Uso

### Crear un Grafo Simple
1. Click en "Crear nodo"
   - ID: A, Nombre: "Nodo A", Tipo: origin
2. Click en "Crear nodo"
   - ID: B, Nombre: "Nodo B", Tipo: waypoint
3. Click en "Crear nodo"
   - ID: C, Nombre: "Nodo C", Tipo: destination
4. Click en "Crear arista"
   - Origen: A, Destino: B, Distancia: 5
5. Click en "Crear arista"
   - Origen: B, Destino: C, Distancia: 3

### Ejecutar Dijkstra
1. Seleccionar Nodo A como origen
2. Seleccionar Nodo C como destino
3. Algoritmo: Dijkstra
4. Click en "Ejecutar"
5. Ver ruta resaltada: A → B → C (costo: 8)

### Generar Grafo Aleatorio
1. Cantidad de nodos: 5
2. Densidad: 0.6
3. Click en "Generar grafo"
4. El sistema crea 5 nodos y conecta ~60% de pares posibles

## 📝 Notas Técnicas

- **Framework**: Express.js
- **Frontend**: Vanilla JavaScript (ES6 modules)
- **Base de datos**: SQLite3 (better-sqlite3)
- **Renderización**: Canvas HTML5
- **Estilos**: CSS Grid + Flexbox

## 🔧 Desarrollo

### Scripts disponibles:
```bash
npm start              # Iniciar servidor
npm run dev           # Iniciar con nodemon (auto-reload)
npm run init-db       # Recrear base de datos
npm test              # Ejecutar pruebas
```

## 📋 Requisitos

- Node.js v16+
- NPM v7+
- Navegador moderno (Chrome, Firefox, Edge, Safari)

## 📄 Licencia

MIT

## 👤 Autor

Proyecto educativo para demostración de algoritmos de grafos.
