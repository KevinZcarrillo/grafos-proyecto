# Configuración e Instalación - GeoRutas GraphGPS Constructor

## Requisitos Previos

1. **Node.js** (v16 o superior)
   - Descargar desde: https://nodejs.org/
   - Verificar instalación: `node --version` y `npm --version`

2. **NPM** (incluido con Node.js)

## Instalación

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Inicializar Base de Datos
```bash
npm run init-db
```

### 3. Iniciar el Servidor
```bash
npm start
```

El servidor estará disponible en: **http://localhost:3000**

## Desarrollo (con auto-reload)
```bash
npm run dev
```

## Uso de la Aplicación

### Crear Nodos
1. Click en "Crear nodo" en el panel izquierdo
2. Completar ID, nombre, tipo y ubicación (lat/lng)
3. Click en "Crear nodo"

### Crear Aristas
1. Click en "Crear arista"
2. Seleccionar nodos origen y destino
3. Ingresar distancia, tiempo y costo
4. Click en "Crear arista"

### Generar Grafo Aleatorio
1. Ajustar "Cantidad de nodos" (2-20)
2. Ajustar "Densidad de aristas" (0-1)
3. Click en "Generar grafo"

### Visualizar Grafo
- El grafo se muestra en el centro como un círculo de nodos
- **Verde**: Nodo origen
- **Rojo**: Nodo destino
- **Gris**: Nodos intermedios
- **Azul oscuro**: Nodo seleccionado

### Ejecutar Algoritmos
1. Seleccionar nodo de origen (requerido para todos)
2. Seleccionar nodo de destino (requerido solo para Dijkstra)
3. Elegir algoritmo: Dijkstra, Prim o Kruskal
4. Elegir criterio: Distancia, Tiempo o Costo
5. Click en "Ejecutar"

### Importar/Exportar JSON

**Exportar:**
- Click en icono descargar en la esquina superior derecha
- Se descarga un archivo `.json` con el grafo

**Importar:**
- Click en icono subir en la esquina superior derecha
- Seleccionar archivo `.json` válido
- El grafo se reemplaza con el contenido del archivo

## Estructura del JSON

```json
{
  "nodes": [
    {
      "id": "A",
      "name": "Nodo A",
      "lat": 22.7709,
      "lng": -102.5833,
      "type": "origin",
      "description": "Descripción opcional"
    }
  ],
  "edges": [
    {
      "id": "AB",
      "sourceId": "A",
      "targetId": "B",
      "distance": 1.5,
      "time": 2.0,
      "cost": 1.5,
      "bidirectional": 1,
      "label": "A-B"
    }
  ]
}
```

## Tipos de Nodo

- **origin**: Nodo inicial (verde)
- **destination**: Nodo final (rojo)
- **waypoint**: Nodo intermedio (gris)

## Algoritmos

- **Dijkstra**: Encuentra la ruta más corta entre dos nodos
- **Prim**: Construye un árbol de expansión mínima
- **Kruskal**: Construye un árbol de expansión mínima mediante ordenamiento

## Criterios de Optimización

- **Distancia**: Optimiza por distancia (en km)
- **Tiempo**: Optimiza por tiempo (en minutos)
- **Costo**: Optimiza por costo ponderado

## Troubleshooting

### El servidor no inicia
- Verificar que Node.js esté instalado: `node --version`
- Verificar que las dependencias estén instaladas: `npm install`
- Revisar que el puerto 3000 no esté en uso

### Error al cargar el grafo
- Verificar que la base de datos fue inicializada: `npm run init-db`
- Revisar la consola del navegador (F12) para más detalles

### JSON inválido al importar
- Verificar que el JSON tenga estructura correcta con `nodes` y `edges`
- Asegurar que todos los IDs sean strings válidos
