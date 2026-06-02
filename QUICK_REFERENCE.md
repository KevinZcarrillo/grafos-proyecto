# Referencia Rápida - GeoRutas GraphGPS Constructor

## 🚀 Inicio Rápido

```bash
# 1. Instalar
npm install

# 2. Inicializar BD
npm run init-db

# 3. Iniciar
npm start

# 4. Abrir
http://localhost:3000
```

## 📝 Comandos Principales

| Acción | Botón | Resultado |
|--------|-------|-----------|
| Crear nodo | [+] | Abre modal para ingresar datos |
| Crear arista | [+] | Abre modal para conectar nodos |
| Generar | [⚡] | Crea grafo aleatorio automático |
| Limpiar | [🗑️] | Elimina todo el grafo |
| Descargar | [↓] | Exporta grafo a JSON |
| Subir | [↑] | Importa grafo desde JSON |
| Ejecutar | [▶] | Corre el algoritmo seleccionado |

## 🎯 Workflow Típico

```
1. [Crear/Generar] grafo
2. [Seleccionar] origen y destino
3. [Elegir] algoritmo y criterio
4. [Ejecutar]
5. [Ver] resultado resaltado
6. [Guardar] si deseas
```

## 📊 Algoritmos

| Algoritmo | Usa | Resultado | Requiere Destino |
|-----------|-----|-----------|------------------|
| Dijkstra | Distancia/Tiempo/Costo | Ruta óptima A→B | ✅ Sí |
| Prim | Distancia/Tiempo/Costo | Árbol mínimo | ❌ No |
| Kruskal | Distancia/Tiempo/Costo | Árbol mínimo | ❌ No |

## 🎨 Visualización

```
🟢 Verde  = Nodo origen
🔴 Rojo   = Nodo destino
⚫ Gris   = Nodo intermedio
🔵 Azul   = Nodo seleccionado
━━━━ Azul = Arista en ruta
```

## 📋 Estructura JSON

**Nodo mínimo:**
```json
{ "id": "A", "name": "Punto A", "lat": 0, "lng": 0 }
```

**Arista mínima:**
```json
{ "id": "AB", "sourceId": "A", "targetId": "B", "distance": 5 }
```

## 🔧 Archivos Clave

| Archivo | Función |
|---------|---------|
| `public/index.html` | Interfaz |
| `public/js/app.js` | Lógica principal |
| `public/js/state.js` | Gestión de estado |
| `public/js/ui.js` | Renderización canvas |
| `public/css/styles.css` | Estilos |
| `algorithms/*.js` | Implementación algoritmos |
| `database/schema.sql` | Esquema BD |

## ⚡ Atajos de Teclado

(Próxima versión)
- `Ctrl+S` = Exportar
- `Ctrl+L` = Importar
- `Ctrl+R` = Ejecutar algoritmo
- `Ctrl+Z` = Deshacer

## 🐛 Errores Comunes

| Error | Solución |
|-------|----------|
| "No hay nodos" | Crear nodos primero |
| "Necesitas origen y destino" | Seleccionar ambos para Dijkstra |
| "JSON inválido" | Verificar estructura {nodes, edges} |
| "Puerto 3000 en uso" | Cambiar puerto en app.js |

## 📞 API Reference

```javascript
// Obtener grafo actual
GET /api/graph

// Importar grafo
POST /api/graph/import
{ nodes: [], edges: [] }

// Ejecutar algoritmo
POST /api/algorithms/run
{
  algorithm: 'dijkstra',
  originId: 'A',
  destinationId: 'E',
  weightKey: 'distance'
}

// Obtener historial
GET /api/history?limit=12

// Limpiar historial
DELETE /api/history
```

## 💡 Tips y Trucos

1. **Densidad óptima**: 0.4-0.6 para grafos visibles
2. **Máx nodos recomendado**: 15-20 para claridad
3. **Exportar frecuentemente**: Guardar trabajos importantes
4. **Probar diferentes criterios**: Los resultados varían
5. **Ver historial**: Para comparar algoritmos

## 🎓 Ejemplos Prácticos

### Ejemplo 1: Ruta de Entrega
```
5 ciudades: A(origen) → B → C → D → E(destino)
Criterio: Tiempo (minimizar horas)
Algoritmo: Dijkstra
Resultado: Ruta más rápida
```

### Ejemplo 2: Red Telefónica
```
10 ciudades a conectar
Criterio: Costo (minimizar inversión)
Algoritmo: Kruskal
Resultado: Red mínima conectada
```

### Ejemplo 3: Distribución de Servicios
```
8 estaciones de trabajo
Criterio: Distancia (minimizar cableado)
Algoritmo: Prim
Resultado: Árbol de conexión mínimo
```

## 🔗 Enlaces Útiles

- [Documentación Dijkstra](https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm)
- [Algoritmo de Prim](https://en.wikipedia.org/wiki/Prim%27s_algorithm)
- [Algoritmo de Kruskal](https://en.wikipedia.org/wiki/Kruskal%27s_algorithm)

## 📱 Dispositivos Soportados

✅ Desktop (Recomendado: 1920x1080+)
✅ Tablet (iPad, etc.)
⚠️ Móvil (Interfaz adaptada pero no óptima)

## 🌐 Navegadores

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+

## 🎯 Próximas Mejoras (v2.0)

- [ ] Atajos de teclado
- [ ] Guardar/Cargar desde servidor
- [ ] Visualización 3D
- [ ] Importar desde coordenadas reales
- [ ] Modo colaborativo
- [ ] Historial completo con gráficos
- [ ] Editor de propiedades en vivo

## 📞 Soporte

Para reportar errores o sugerencias, contacta al equipo de desarrollo.

---
**Última actualización**: Junio 2026
**Versión**: 1.0
