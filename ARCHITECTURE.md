# Arquitectura Visual - GeoRutas GraphGPS Constructor

## 🎨 Interfaz Principal

```
┌─────────────────────────────────────────────────────────────────────────┐
│  GeoRutas GraphGPS                            [↓] [↑] [≡]              │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│  ┌──────────────────────┐   ┌─────────────────────┐   ┌──────────────┐ │
│  │   PANEL IZQUIERDO    │   │  CANVAS CENTRAL     │   │ PANEL DERECHO│ │
│  │   (Constructor)      │   │  (Visualización)    │   │  (Algoritmos)│ │
│  │                      │   │                     │   │              │ │
│  │ • Nodos: 5           │   │      B   ┌────┐    │   │ ORIGEN: __   │ │
│  │ • Aristas: 7         │   │    ╱ │ ╲  │ 5  │    │   │ DESTINO: __  │ │
│  │                      │   │   A  │  C  │    │    │   │              │ │
│  │ [+ Crear nodo]       │   │    ╲ │ ╱  └────┘    │   │ ALG: Dijkstra│ │
│  │ [+ Crear arista]     │   │      E              │   │ CRT: Distancia│ │
│  │                      │   │                     │   │              │ │
│  │ [⚡ Generar]        │   │     LEYENDA:        │   │ [▶ Ejecutar]  │ │
│  │ [🗑️ Limpiar todo]    │   │  🟢 Origen          │   │              │ │
│  │                      │   │  🔴 Destino         │   │ RESULTADO:   │ │
│  │ NODOS:               │   │  ⚫ Intermedio       │   │ ─────────    │ │
│  │ ─────────────────    │   │  🔵 En ruta         │   │ Costo: 9.3   │ │
│  │ A | origin | [🗑️]    │   │                     │   │ Nodos: 4     │ │
│  │ B | waypoint| [🗑️]   │   │                     │   │ Ruta: A→B... │ │
│  │ ...                  │   │                     │   │              │ │
│  │                      │   │                     │   │              │ │
│  │ ARISTAS:             │   │                     │   │              │ │
│  │ ─────────────────    │   │                     │   │              │ │
│  │ AB | A→B | 5 | [🗑️]  │   │                     │   │              │ │
│  │ BC | B→C | 3 | [🗑️]  │   │                     │   │              │ │
│  │ ...                  │   │                     │   │              │ │
│  └──────────────────────┘   └─────────────────────┘   └──────────────┘ │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## 📱 Flujo de Interacción

### 1. Crear Grafo

```
OPCIÓN A: Manual
──────────────────
[+ Crear nodo]
    ↓
[Modal] Ingresar datos
    ↓
[Crear nodo]
    ↓
Nodo aparece en lista + canvas
    ↓
Repetir hasta tener N nodos
    ↓
[+ Crear arista]
    ↓
[Modal] Seleccionar nodos + pesos
    ↓
[Crear arista]
    ↓
Arista aparece en lista + canvas

OPCIÓN B: Automático
───────────────────
[⚡ Generar]
    ↓
[Modal] Cantidad: 5, Densidad: 0.6
    ↓
Sistema genera N nodos
    ↓
Sistema crea ~60% de aristas posibles
    ↓
Grafo completo visible
```

### 2. Analizar Grafo

```
Seleccionar origen
    ↓
Seleccionar destino (si Dijkstra)
    ↓
Elegir algoritmo (Dijkstra/Prim/Kruskal)
    ↓
Elegir criterio (Distancia/Tiempo/Costo)
    ↓
[▶ Ejecutar]
    ↓
Algoritmo se ejecuta en backend
    ↓
Resultado se recibe
    ↓
Ruta/MST se resalta en canvas
    ↓
Métricas se muestran en panel derecho
```

### 3. Guardar/Cargar

```
Exportar:
──────────
[↓ Descargar]
    ↓
JSON se genera
    ↓
Archivo se descarga: grafo-{timestamp}.json
    ↓
Guardado en descargas

Importar:
────────
[↑ Subir]
    ↓
[Seleccionar archivo]
    ↓
JSON se valida
    ↓
Grafo se reemplaza
    ↓
Canvas se actualiza
    ↓
Listo para analizar
```

## 🎯 Flujo de Algoritmos

### Dijkstra (Ruta Más Corta)

```
ENTRADA: origen, destino, criterio (distance/time/cost)
    ↓
VALIDACIÓN:
  ✓ ¿Origen existe?
  ✓ ¿Destino existe?
  ✓ ¿Son diferentes?
    ↓
ALGORITMO:
  1. Distancia[origen] = 0, resto = ∞
  2. Para cada nodo no visitado:
     - Seleccionar nodo con menor distancia
     - Actualizar distancias de vecinos
     - Marcar como visitado
  3. Reconstruir ruta desde destino al origen
    ↓
SALIDA: { path: [A, B, C], totalCost: 9.3 }
    ↓
VISUALIZACIÓN:
  - Nodos de la ruta resaltados
  - Aristas de la ruta en azul
  - Costo total mostrado
```

### Prim (Árbol Expandido Mínimo)

```
ENTRADA: grafo, criterio (distance/time/cost)
    ↓
ALGORITMO:
  1. Comenzar con nodo inicial
  2. Marcar como visitado
  3. Mientras hay nodos no visitados:
     - Encontrar arista mínima desde visitados a no visitados
     - Agregar arista al árbol
     - Marcar nodo destino como visitado
    ↓
SALIDA: { edges: [AB, BC, CD, DE], totalCost: 9.6 }
    ↓
VISUALIZACIÓN:
  - Todas las aristas del MST en azul
  - Costo total mostrado
  - Todos los nodos conectados
```

### Kruskal (Árbol Expandido Mínimo)

```
ENTRADA: grafo, criterio (distance/time/cost)
    ↓
ALGORITMO:
  1. Ordenar todas las aristas por peso
  2. Para cada arista (menor a mayor):
     - ¿Conecta dos componentes diferentes?
     - Sí: Agregar al árbol, unir componentes
     - No: Saltar (evitar ciclos)
    ↓
SALIDA: { edges: [BC, DE, CD, AB], totalCost: 9.6 }
    ↓
VISUALIZACIÓN:
  - Aristas seleccionadas en azul
  - Costo total mostrado
  - Sin ciclos garantizado
```

## 📊 Estructura de Datos

### En Frontend (state.js)

```javascript
state = {
  graph: {
    nodes: [
      { id, name, lat, lng, type, description }
    ],
    edges: [
      { id, sourceId, targetId, distance, time, cost, bidirectional, label }
    ]
  },
  originId: string,
  destinationId: string,
  algorithm: 'dijkstra|prim|kruskal',
  weightKey: 'distance|time|cost',
  result: {
    path: [],
    edges: [],
    totalCost: number
  }
}
```

### En Backend (Base de Datos)

```
NODES
├── id (PK)
├── name
├── lat
├── lng
├── type
└── description

EDGES
├── id (PK)
├── source_id (FK)
├── target_id (FK)
├── distance
├── time
├── cost
├── bidirectional
└── label
```

## 🔄 API Endpoints

```
GET /api/graph
  → Obtiene grafo actual
  ← { nodes: [], edges: [] }

POST /api/graph/import
  → Importa nuevo grafo
  ← { nodes: [], edges: [] }

POST /api/algorithms/run
  → Ejecuta algoritmo
  ← { path: [], edges: [], totalCost: number }

GET /api/history?limit=12
  → Obtiene historial
  ← [ { algorithm, totalCost, ... } ]

DELETE /api/history
  → Limpia historial
  ← { ok: true }
```

## 🎨 Paleta de Colores

```
Nodo Origen      🟢 #059669 (Verde oscuro)
Nodo Destino     🔴 #dc2626 (Rojo)
Nodo Intermedio  ⚫ #6b7280 (Gris)
Nodo Seleccionado 🔵 #2563eb (Azul)

Arista Normal    Gris claro
Arista En Ruta   Azul oscuro (#2563eb)

Fondo            Blanco
Panel            Blanco con borde gris claro
Botón Primario   Gradiente azul
```

## 📈 Complejidad Computacional

```
DIJKSTRA:
- Tiempo: O((V + E) log V) con minHeap
- Espacio: O(V + E)

PRIM:
- Tiempo: O((V + E) log V) con minHeap
- Espacio: O(V + E)

KRUSKAL:
- Tiempo: O(E log E) por ordenamiento
- Espacio: O(V + E)

donde V = cantidad de vértices (nodos)
      E = cantidad de aristas
```

## 🧪 Casos de Prueba Clave

```
Test 1: Crear grafo manual
  ✓ Nodos se agregan correctamente
  ✓ Aristas se crean entre nodos válidos
  ✓ Canvas se actualiza

Test 2: Generar grafo aleatorio
  ✓ Se crean N nodos
  ✓ Se crean ~(N²/2 × densidad) aristas
  ✓ Primer nodo es origen, último es destino

Test 3: Dijkstra con A→E
  ✓ Encuentra ruta óptima
  ✓ Resalta ruta en canvas
  ✓ Muestra costo correcto

Test 4: Prim
  ✓ Conecta todos los nodos
  ✓ Usa N-1 aristas (para N nodos)
  ✓ Minimiza costo total

Test 5: Import/Export
  ✓ Exporta JSON válido
  ✓ Importa JSON válido
  ✓ Grafo se restaura idénticamente
```
