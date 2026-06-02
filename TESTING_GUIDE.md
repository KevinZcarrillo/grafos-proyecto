# Guía de Pruebas - GeoRutas GraphGPS Constructor

## 🧪 Requisitos Previos
- Node.js v16+ instalado
- Servidor iniciado: `npm start` o `npm run dev`
- Navegador web moderno

## 📋 Casos de Prueba

### Caso 1: Crear Grafo Manual
**Objetivo**: Verificar que se pueden crear nodos y aristas manualmente

**Pasos**:
1. Abrir http://localhost:3000
2. Click en "Crear nodo"
3. Completar formulario:
   - ID: A
   - Nombre: Inicio
   - Tipo: origin
   - Lat: 0
   - Lng: 0
4. Click en "Crear nodo"
5. Repetir para nodo B (tipo: waypoint) y C (tipo: destination)
6. Click en "Crear arista"
7. Origen: A, Destino: B
8. Distancia: 5, Tiempo: 10, Costo: 5
9. Click en "Crear arista"
10. Crear otra arista: B → C (distancia: 3)

**Resultado esperado**:
- ✅ 3 nodos visibles en el grafo
- ✅ 2 aristas conectando los nodos
- ✅ Métricas actualizadas (3 nodos, 2 aristas)

---

### Caso 2: Generar Grafo Aleatorio
**Objetivo**: Verificar que la generación automática funciona

**Pasos**:
1. Click en "Limpiar todo" (si hay grafo anterior)
2. Cantidad de nodos: 5
3. Densidad: 0.6
4. Click en "Generar grafo"

**Resultado esperado**:
- ✅ Se crean 5 nodos (A, B, C, D, E)
- ✅ Se crean aristas aleatorias (~60% de densidad)
- ✅ Grafo visible en canvas
- ✅ Primer nodo es verde (origen), último es rojo (destino)

---

### Caso 3: Ejecutar Dijkstra
**Objetivo**: Encontrar la ruta más corta

**Pasos**:
1. Tener un grafo con al menos 3 nodos
2. Seleccionar nodo origen (verde)
3. Seleccionar nodo destino (rojo)
4. Algoritmo: Dijkstra
5. Criterio: Distancia
6. Click en "Ejecutar"

**Resultado esperado**:
- ✅ El resultado muestra "Algoritmo: dijkstra"
- ✅ Muestra costo total
- ✅ Muestra cantidad de elementos en ruta
- ✅ Ruta resaltada en azul en el grafo

**Datos de prueba**:
- Grafo: A → B (5) → C (3) → E, A → E (8)
- Origen: A, Destino: E
- Resultado esperado: A → B → C → E (costo: ~11) ✓

---

### Caso 4: Ejecutar Prim
**Objetivo**: Construir árbol de expansión mínima

**Pasos**:
1. Tener un grafo con 4+ nodos
2. Seleccionar algoritmo: Prim
3. Criterio: Distancia
4. Click en "Ejecutar" (no requiere destino)

**Resultado esperado**:
- ✅ El resultado muestra "Algoritmo: prim"
- ✅ Muestra costo total del árbol
- ✅ Número de nodos visitados = total de nodos
- ✅ Aristas del MST resaltadas en azul

**Notas**:
- Prim no requiere nodo de destino
- El resultado es un árbol conectado mínimo

---

### Caso 5: Ejecutar Kruskal
**Objetivo**: Construir árbol de expansión mínima por ordenamiento

**Pasos**:
1. Tener un grafo con 4+ nodos
2. Seleccionar algoritmo: Kruskal
3. Criterio: Costo
4. Click en "Ejecutar"

**Resultado esperado**:
- ✅ El resultado muestra "Algoritmo: kruskal"
- ✅ Muestra costo total del árbol
- ✅ Aristas ordenadas por peso ascendente
- ✅ Sin ciclos en el árbol resultante

---

### Caso 6: Exportar JSON
**Objetivo**: Verificar que el grafo se puede exportar

**Pasos**:
1. Crear un grafo (manual o aleatorio)
2. Click en icono descargar (⬇️) en la esquina superior derecha
3. Se descarga archivo `grafo-{timestamp}.json`
4. Abrir archivo descargado en editor

**Resultado esperado**:
- ✅ Archivo JSON válido
- ✅ Contiene propiedades: `nodes` y `edges`
- ✅ Estructura coincide con el grafo visible

**Estructura esperada**:
```json
{
  "nodes": [...],
  "edges": [...]
}
```

---

### Caso 7: Importar JSON
**Objetivo**: Cargar un grafo desde archivo

**Pasos**:
1. Click en icono subir (⬆️) en la esquina superior derecha
2. Seleccionar archivo [demo-graph.json](./examples/demo-graph.json)
3. El grafo se carga automáticamente

**Resultado esperado**:
- ✅ Grafo importado correctamente
- ✅ Nodos: Centro Histórico, Plaza Principal, Barrio Antiguo, etc.
- ✅ Aristas conectando los puntos
- ✅ Métricas actualizadas

---

### Caso 8: Cambiar Criterio de Optimización
**Objetivo**: Verificar que cada criterio produce resultados diferentes

**Pasos**:
1. Tener un grafo con distintos pesos (distance, time, cost)
2. Ejecutar Dijkstra con criterio: Distancia
3. Anotar resultado
4. Ejecutar Dijkstra nuevamente con criterio: Tiempo
5. Comparar resultados

**Resultado esperado**:
- ✅ El criterio "Distancia" optimiza por distancia
- ✅ El criterio "Tiempo" optimiza por tiempo
- ✅ Los resultados pueden ser diferentes
- ✅ La ruta se resalta correctamente en cada caso

---

### Caso 9: Listar Nodos
**Objetivo**: Verificar que se muestran correctamente en el panel

**Pasos**:
1. Crear grafo con 3+ nodos
2. Revisar panel izquierdo, sección "Nodos"
3. Verificar que cada nodo tiene:
   - ID
   - Nombre
   - Tipo (origin/destination/waypoint)
   - Botón eliminar

**Resultado esperado**:
- ✅ Todos los nodos aparecen en la lista
- ✅ Información correcta
- ✅ Botón eliminar funcional

---

### Caso 10: Listar Aristas
**Objetivo**: Verificar que se muestran correctamente en el panel

**Pasos**:
1. Crear grafo con 3+ aristas
2. Revisar panel izquierdo, sección "Aristas"
3. Verificar que cada arista muestra:
   - ID
   - Conexión (origen → destino)
   - Peso
   - Botón eliminar

**Resultado esperado**:
- ✅ Todas las aristas aparecen en la lista
- ✅ Información correcta
- ✅ Botón eliminar funcional

---

### Caso 11: Visualización de Grafo
**Objetivo**: Verificar que el canvas renderiza correctamente

**Pasos**:
1. Crear un grafo
2. Verificar colores:
   - Nodo verde (origen)
   - Nodo rojo (destino)
   - Nodos grises (intermedios)
3. Verificar que los nodos están distribuidos en círculo
4. Verificar que las aristas conectan correctamente
5. Verificar etiquetas de peso en las aristas

**Resultado esperado**:
- ✅ Distribución circular de nodos
- ✅ Colores correctos
- ✅ Aristas dibujadas
- ✅ Pesos etiquetados
- ✅ Leyenda visible

---

### Caso 12: Eliminar Nodo
**Objetivo**: Verificar que al eliminar un nodo se eliminan también sus aristas

**Pasos**:
1. Crear grafo: A → B → C
2. Click en botón eliminar del nodo B
3. Verificar cambios

**Resultado esperado**:
- ✅ Nodo B desaparece
- ✅ Aristas A-B y B-C se eliminan
- ✅ Métricas actualizadas
- ✅ Grafo se redibuja

---

### Caso 13: Selección Origen/Destino
**Objetivo**: Verificar que se pueden seleccionar nodos para algoritmos

**Pasos**:
1. Tener un grafo
2. Panel derecho → Seleccionar origen
3. Panel derecho → Seleccionar destino
4. Los nodos deben resaltarse

**Resultado esperado**:
- ✅ Nodo origen resaltado
- ✅ Nodo destino resaltado
- ✅ Selects actualizados en panel derecho
- ✅ Botón "Ejecutar" habilitado

---

## 🐛 Pruebas de Errores

### Error 1: Sin grafo
**Paso**: Click en "Ejecutar" sin nodos
**Resultado esperado**: 
- ⚠️ Mensaje: "No hay nodos en el grafo"

### Error 2: Origen/destino iguales
**Paso**: Seleccionar mismo nodo para origen y destino
**Resultado esperado**:
- ⚠️ Mensaje: "Los nodos deben ser diferentes"

### Error 3: JSON inválido
**Paso**: Intentar importar archivo JSON sin estructura correcta
**Resultado esperado**:
- ❌ Mensaje: "Formato JSON inválido"

### Error 4: Crear arista sin nodos
**Paso**: Click en "Crear arista" sin nodos en el grafo
**Resultado esperado**:
- ⚠️ Mensaje: "Necesitas al menos 2 nodos"

---

## ✅ Checklist Final

- [ ] Crear nodos funcionan
- [ ] Crear aristas funcionan
- [ ] Generar grafo aleatorio funciona
- [ ] Dijkstra ejecuta correctamente
- [ ] Prim ejecuta correctamente
- [ ] Kruskal ejecuta correctamente
- [ ] Exportar JSON funciona
- [ ] Importar JSON funciona
- [ ] Eliminación de elementos funciona
- [ ] Canvas renderiza correctamente
- [ ] Colores son intuitivos
- [ ] Mensajes de error son claros
- [ ] Rendimiento es aceptable
- [ ] Responsive en móvil

---

## 📊 Resultados Esperados por Algoritmo

### Dijkstra (A → E en demo-graph.json)
- **Ruta**: A → B → C → E (alternativa: A → D → E)
- **Distancia esperada**: ~9.4 km (B-C-E) o ~9.3 km (A-D-E)

### Prim
- **Nodos conectados**: 5
- **Aristas MST**: 4
- **Costo esperado**: ~9.6 (suma mínima de pesos)

### Kruskal
- **Nodos conectados**: 5
- **Aristas MST**: 4
- **Costo esperado**: ~9.6 (suma mínima de pesos ordenados)

---

## 🎯 Conclusión

Cuando todos los casos pasen, el sistema está listo para producción.
