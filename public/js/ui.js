import { state } from './state.js';

// ============ NOTIFICACIONES ============
export function showNotification(message, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ============ MÉTRICAS ============
export function updateMetrics() {
  document.getElementById('metricNodes').textContent = state.graph.nodes.length;
  document.getElementById('metricEdges').textContent = state.graph.edges.length;
  const mapNodesCount = document.getElementById('mapNodesCount');
  if (mapNodesCount) {
    mapNodesCount.textContent = `${state.graph.nodes.length} nodos`;
  }
}

export function showToast(message, type = 'info') {
  showNotification(message, type);
}

export function renderControls() {
  const originSelect = document.getElementById('originSelect');
  const destSelect = document.getElementById('destinationSelect');
  if (originSelect) originSelect.value = state.originId || '';
  if (destSelect) destSelect.value = state.destinationId || '';

  const statusText = document.getElementById('mapStatusText');
  const algorithmLabel = document.getElementById('mapAlgorithmLabel');
  if (statusText) {
    statusText.textContent = state.originId && state.destinationId
      ? `Origen ${state.originId}, destino ${state.destinationId}`
      : 'Selecciona origen y destino';
  }
  if (algorithmLabel) {
    algorithmLabel.textContent = state.algorithm
      ? state.algorithm.charAt(0).toUpperCase() + state.algorithm.slice(1)
      : 'Dijkstra';
  }
}

export function renderResultSummary() {
  const container = document.getElementById('resultContainer');
  if (!container) return;

  if (!state.result) {
    container.innerHTML = '<p class="empty-state">Ejecuta un algoritmo para ver el resultado</p>';
    return;
  }

  const totalCost = state.result.totalCost || 0;
  const visitedCount = state.result.path ? state.result.path.length : state.result.edges ? state.result.edges.length : 0;

  container.innerHTML = `
    <div class="result-stats">
      <div><span>Algoritmo</span><strong>${state.algorithm}</strong></div>
      <div><span>Costo total</span><strong>${totalCost.toFixed(2)}</strong></div>
      <div><span>Elementos</span><strong>${visitedCount}</strong></div>
    </div>
    ${state.result.path ? `
      <div class="result-path">
        <strong>Ruta:</strong>
        <small>${state.result.path.join(' → ')}</small>
      </div>
    ` : ''}
  `;
}

// ============ RENDERIZACIÓN DE GRAFO ============
export function renderGraph(graph, result) {
  const canvas = document.getElementById('graphCanvas');
  const ctx = canvas.getContext('2d');
  
  // Redimensionar canvas
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  if (!graph || graph.nodes.length === 0) {
    ctx.fillStyle = '#f0f0f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#999';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Crea nodos y aristas para visualizar el grafo', canvas.width / 2, canvas.height / 2);
    return;
  }

  // Limpiar canvas
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Calcular posiciones de nodos (en forma de círculo)
  const nodePositions = {};
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = Math.min(canvas.width, canvas.height) / 3;

  graph.nodes.forEach((node, index) => {
    const angle = (index / graph.nodes.length) * 2 * Math.PI;
    nodePositions[node.id] = {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle)
    };
  });

  // Determinar aristas a resaltar
  let highlightedEdges = [];
  if (result) {
    if (result.path) {
      for (let i = 0; i < result.path.length - 1; i++) {
        highlightedEdges.push({
          source: result.path[i],
          target: result.path[i + 1]
        });
      }
    }
    if (result.edges) {
      highlightedEdges = result.edges.map(e => ({
        source: e.sourceId || e.source,
        target: e.targetId || e.target
      }));
    }
  }

  // Dibujar aristas
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 2;

  graph.edges.forEach((edge) => {
    const source = nodePositions[edge.sourceId];
    const target = nodePositions[edge.targetId];

    if (source && target) {
      // Verificar si es parte del resultado
      const isHighlighted = highlightedEdges.some(
        e => (e.source === edge.sourceId && e.target === edge.targetId) ||
             (e.target === edge.sourceId && e.source === edge.targetId)
      );

      ctx.strokeStyle = isHighlighted ? '#2563eb' : '#e5e7eb';
      ctx.lineWidth = isHighlighted ? 3 : 2;

      ctx.beginPath();
      ctx.moveTo(source.x, source.y);
      ctx.lineTo(target.x, target.y);
      ctx.stroke();

      // Dibujar etiqueta de peso
      const midX = (source.x + target.x) / 2;
      const midY = (source.y + target.y) / 2;
      ctx.fillStyle = '#666';
      ctx.font = '10px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const weight = edge[state.weightKey] || edge.distance;
      ctx.fillText(weight, midX, midY);
    }
  });

  // Dibujar nodos
  graph.nodes.forEach((node) => {
    const pos = nodePositions[node.id];
    if (!pos) return;

    // Determinar color según tipo
    let nodeColor = '#6b7280';
    if (node.type === 'origin') nodeColor = '#059669';
    if (node.type === 'destination') nodeColor = '#dc2626';
    if (state.originId === node.id || state.destinationId === node.id) nodeColor = '#2563eb';

    // Dibujar círculo
    ctx.fillStyle = nodeColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 20, 0, 2 * Math.PI);
    ctx.fill();

    // Dibujar borde si está seleccionado
    if (state.originId === node.id || state.destinationId === node.id) {
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 20, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Dibujar ID del nodo
    ctx.fillStyle = 'white';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(node.id, pos.x, pos.y);
  });

  // Dibujar leyenda
  drawLegend(ctx, canvas.width, canvas.height);
}

function drawLegend(ctx, width, height) {
  const legendX = 10;
  const legendY = 10;
  const itemHeight = 20;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.fillRect(legendX, legendY, 150, 100);
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 1;
  ctx.strokeRect(legendX, legendY, 150, 100);

  ctx.fillStyle = '#333';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  // Etiquetas
  const items = [
    { color: '#059669', text: 'Origen' },
    { color: '#dc2626', text: 'Destino' },
    { color: '#6b7280', text: 'Waypoint' },
    { color: '#2563eb', text: 'En ruta' }
  ];

  items.forEach((item, i) => {
    ctx.fillStyle = item.color;
    ctx.beginPath();
    ctx.arc(legendX + 10, legendY + 15 + i * itemHeight, 5, 0, 2 * Math.PI);
    ctx.fill();

    ctx.fillStyle = '#333';
    ctx.fillText(item.text, legendX + 25, legendY + 10 + i * itemHeight);
  });
}

// ============ UI GENERAL ============
export function updateUI() {
  updateMetrics();
}

export async function loadHistory() {
  try {
    state.history = await api.getHistory();
    renderHistory();
  } catch (error) {
    showToast(error.message);
  }
}

function downloadResult() {
  if (!state.result) {
    showToast('No hay resultado para descargar.');
    return;
  }
  const blob = new Blob([JSON.stringify({ result: state.result, graph: state.graph }, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `georutas-${state.result.algorithm}-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

async function importGraphFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const graph = JSON.parse(text);
    const imported = await api.importGraph(graph);
    state.graph = imported;
    state.originId = null;
    state.destinationId = null;
    state.result = null;
    state.routeCoordinates = [];
    renderControls();
    renderGraph();
    drawResult();
    renderResultSummary();
    fitToGraph();
    showToast('Grafo importado correctamente.');
  } catch (error) {
    showToast(error.message);
  } finally {
    event.target.value = '';
  }
}
