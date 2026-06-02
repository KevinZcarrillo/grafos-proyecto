import { api } from './api.js';
import { state, nodeById, edgeById, addNode, removeNode, addEdge, removeEdge, setSelection, resetSelection, clearGraph } from './state.js';
import { renderGraph as renderMap, drawResult, initializeMap } from './map.js';
import { updateMetrics, updateUI, renderControls, showNotification } from './ui.js';

// ============ INICIALIZACIÓN ============
document.addEventListener('DOMContentLoaded', async () => {
  try {
    // Cargar grafo inicial
    const graph = await api.getGraph();
    state.graph = graph;
    
    // Renderizar UI inicial
    initializeMap();
    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    
  } catch (error) {
    console.error('Error al cargar grafo:', error);
  }

  if (window.innerWidth < 1180) {
    // Abrir ambos paneles en ventanas estrechas para mostrar la UI completa
    const builder = document.getElementById('builderPanel');
    const algorithm = document.getElementById('algorithmPanel');
    if (builder) builder.classList.add('active');
    if (algorithm) algorithm.classList.add('active');
    // Añadir una clase al body para forzar el layout tipo desktop
    document.body.classList.add('force-desktop');
  }

  attachEventListeners();
});

// ============ EVENT LISTENERS ============
function attachEventListeners() {
  // Botones del header
  document.getElementById('btnExportJSON').addEventListener('click', handleExportJSON);
  document.getElementById('btnImportJSON').addEventListener('click', handleImportJSON);
  document.getElementById('btnOpenPanel').addEventListener('click', toggleBuilderPanel);

  // Botones de construcción
  document.getElementById('btnCreateNode').addEventListener('click', openNodeModal);
  document.getElementById('btnCreateEdge').addEventListener('click', openEdgeModal);
  document.getElementById('btnGenerateGraph').addEventListener('click', handleGenerateGraph);
  document.getElementById('btnClearGraph').addEventListener('click', handleClearGraph);

  // Modales de nodo
  document.getElementById('nodeForm').addEventListener('submit', handleCreateNode);
  document.getElementById('btnCloseNodeModal').addEventListener('click', closeNodeModal);
  document.getElementById('btnCancelNode').addEventListener('click', closeNodeModal);
  document.getElementById('nodeModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeNodeModal();
  });

  // Modales de arista
  document.getElementById('edgeForm').addEventListener('submit', handleCreateEdge);
  document.getElementById('btnCloseEdgeModal').addEventListener('click', closeEdgeModal);
  document.getElementById('btnCancelEdge').addEventListener('click', closeEdgeModal);
  document.getElementById('edgeModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeEdgeModal();
  });

  // Selección de origen/destino
  document.getElementById('originSelect').addEventListener('change', (e) => {
    setSelection('origin', e.target.value || null);
    renderMap();
    drawResult();
  });

  document.getElementById('destinationSelect').addEventListener('change', (e) => {
    setSelection('destination', e.target.value || null);
    renderMap();
    drawResult();
  });

  document.getElementById('btnClearSelection').addEventListener('click', () => {
    resetSelection();
    updateNodeSelects();
    renderMap();
    drawResult();
  });

  // Algoritmos
  document.getElementById('algorithmSelect').addEventListener('change', (e) => {
    state.algorithm = e.target.value;
    renderControls();
  });

  document.getElementById('weightSelect').addEventListener('change', (e) => {
    state.weightKey = e.target.value;
  });

  document.getElementById('btnRunAlgorithm').addEventListener('click', handleRunAlgorithm);

  // Import/Export
  document.getElementById('fileInput').addEventListener('change', handleFileImport);
  document.getElementById('btnOpenPanel').addEventListener('click', () => {
    document.getElementById('builderPanel').classList.toggle('active');
  });

  document.getElementById('btnClosePanel').addEventListener('click', () => {
    document.getElementById('builderPanel').classList.remove('active');
  });
}

// ============ NODOS ============
function openNodeModal() {
  document.getElementById('nodeForm').reset();
  document.getElementById('nodeModal').classList.add('active');
}

function closeNodeModal() {
  document.getElementById('nodeModal').classList.remove('active');
  document.getElementById('nodeForm').reset();
}

async function handleCreateNode(e) {
  e.preventDefault();

  const node = {
    id: document.getElementById('nodeId').value.trim(),
    name: document.getElementById('nodeName').value.trim(),
    lat: parseFloat(document.getElementById('nodeLat').value) || 0,
    lng: parseFloat(document.getElementById('nodeLng').value) || 0,
    type: document.getElementById('nodeType').value,
    description: document.getElementById('nodeDescription').value.trim()
  };

  try {
    if (!node.id) throw new Error('El ID del nodo es requerido');
    if (!node.name) throw new Error('El nombre del nodo es requerido');

    addNode(node);
    await api.importGraph(state.graph);

    closeNodeModal();
    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    showNotification(`Nodo ${node.id} creado exitosamente`, 'success');

  } catch (error) {
    showNotification(error.message, 'error');
  }
}

function renderNodesList() {
  const container = document.getElementById('nodesList');
  const count = document.getElementById('countNodes');
  
  count.textContent = state.graph.nodes.length;

  if (state.graph.nodes.length === 0) {
    container.innerHTML = '<p class="empty-state">No hay nodos. Crea uno para empezar.</p>';
    return;
  }

  container.innerHTML = state.graph.nodes.map(node => `
    <div class="item-row">
      <div class="item-info">
        <strong>${node.id}</strong>
        <small>${node.name}</small>
      </div>
      <div class="item-type">${node.type}</div>
      <button class="icon-button delete-btn" onclick="window.deleteNode('${node.id}')">
        <span class="material-symbols-rounded">delete</span>
      </button>
    </div>
  `).join('');
}

window.deleteNode = async function(nodeId) {
  try {
    removeNode(nodeId);
    await api.importGraph(state.graph);
    
    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    showNotification(`Nodo ${nodeId} eliminado`, 'success');

  } catch (error) {
    showNotification(error.message, 'error');
  }
};

// ============ ARISTAS ============
function openEdgeModal() {
  if (state.graph.nodes.length < 2) {
    showNotification('Necesitas al menos 2 nodos para crear una arista', 'warning');
    return;
  }

  document.getElementById('edgeForm').reset();
  const sourceSelect = document.getElementById('edgeSourceId');
  const targetSelect = document.getElementById('edgeTargetId');

  sourceSelect.innerHTML = state.graph.nodes.map(n => `<option value="${n.id}">${n.id}</option>`).join('');
  targetSelect.innerHTML = state.graph.nodes.map(n => `<option value="${n.id}">${n.id}</option>`).join('');

  if (state.graph.nodes.length > 1) {
    targetSelect.value = state.graph.nodes[1].id;
  }

  document.getElementById('edgeModal').classList.add('active');
}

function closeEdgeModal() {
  document.getElementById('edgeModal').classList.remove('active');
  document.getElementById('edgeForm').reset();
}

async function handleCreateEdge(e) {
  e.preventDefault();

  const edge = {
    id: document.getElementById('edgeId').value.trim(),
    sourceId: document.getElementById('edgeSourceId').value,
    targetId: document.getElementById('edgeTargetId').value,
    distance: parseFloat(document.getElementById('edgeDistance').value),
    time: parseFloat(document.getElementById('edgeTime').value),
    cost: parseFloat(document.getElementById('edgeCost').value),
    bidirectional: document.getElementById('edgeBidirectional').checked ? 1 : 0,
    label: document.getElementById('edgeLabel').value.trim()
  };

  try {
    if (!edge.id) throw new Error('El ID de la arista es requerido');
    if (edge.sourceId === edge.targetId) throw new Error('Los nodos origen y destino no pueden ser iguales');

    addEdge(edge);
    await api.importGraph(state.graph);

    closeEdgeModal();
    updateMetrics();
    renderMap();
    drawResult();
    showNotification(`Arista ${edge.id} creada exitosamente`, 'success');

  } catch (error) {
    showNotification(error.message, 'error');
  }
}

function renderEdgesList() {
  const container = document.getElementById('edgesList');
  const count = document.getElementById('countEdges');

  count.textContent = state.graph.edges.length;

  if (state.graph.edges.length === 0) {
    container.innerHTML = '<p class="empty-state">No hay aristas. Crea una para conectar nodos.</p>';
    return;
  }

  container.innerHTML = state.graph.edges.map(edge => `
    <div class="item-row">
      <div class="item-info">
        <strong>${edge.id}</strong>
        <small>${edge.sourceId} → ${edge.targetId}</small>
      </div>
      <div class="item-type">${edge.distance}</div>
      <button class="icon-button delete-btn" onclick="window.deleteEdge('${edge.id}')">
        <span class="material-symbols-rounded">delete</span>
      </button>
    </div>
  `).join('');
}

window.deleteEdge = async function(edgeId) {
  try {
    removeEdge(edgeId);
    await api.importGraph(state.graph);
    
    updateMetrics();
    renderMap();
    drawResult();
    showNotification(`Arista ${edgeId} eliminada`, 'success');

  } catch (error) {
    showNotification(error.message, 'error');
  }
};

// ============ GENERACIÓN AUTOMÁTICA ============
async function handleGenerateGraph() {
  const nodeCount = parseInt(document.getElementById('autoNodes').value);
  const density = parseFloat(document.getElementById('autoDensity').value);

  if (nodeCount < 2 || nodeCount > 20) {
    showNotification('La cantidad de nodos debe estar entre 2 y 20', 'error');
    return;
  }

  if (density < 0 || density > 1) {
    showNotification('La densidad debe estar entre 0 y 1', 'error');
    return;
  }

  clearGraph();

  // Crear nodos
  for (let i = 0; i < nodeCount; i++) {
    const nodeId = String.fromCharCode(65 + i);
    const angle = (i / nodeCount) * 2 * Math.PI;
    const radius = 5;

    addNode({
      id: nodeId,
      name: `Nodo ${nodeId}`,
      lat: radius * Math.cos(angle),
      lng: radius * Math.sin(angle),
      type: i === 0 ? 'origin' : i === nodeCount - 1 ? 'destination' : 'waypoint',
      description: ''
    });
  }

  // Crear aristas aleatoriamente según densidad
  let edgeId = 0;
  for (let i = 0; i < nodeCount; i++) {
    for (let j = i + 1; j < nodeCount; j++) {
      if (Math.random() < density) {
        const sourceId = String.fromCharCode(65 + i);
        const targetId = String.fromCharCode(65 + j);
        const weight = Math.floor(Math.random() * 10) + 1;

        addEdge({
          id: String(edgeId++),
          sourceId: sourceId,
          targetId: targetId,
          distance: weight,
          time: weight,
          cost: weight,
          bidirectional: 1,
          label: `${sourceId}-${targetId}`
        });
      }
    }
  }

  try {
    await api.importGraph(state.graph);
    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    showNotification(`Grafo generado con ${nodeCount} nodos`, 'success');

  } catch (error) {
    showNotification('Error al generar grafo: ' + error.message, 'error');
  }
}

// ============ LIMPIAR GRAFO ============
async function handleClearGraph() {
  if (!confirm('¿Estás seguro de que deseas eliminar todo el grafo?')) return;

  try {
    clearGraph();
    await api.importGraph(state.graph);

    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    showNotification('Grafo eliminado', 'success');

  } catch (error) {
    showNotification(error.message, 'error');
  }
}

// ============ SELECTS ============
function updateNodeSelects() {
  const originSelect = document.getElementById('originSelect');
  const destSelect = document.getElementById('destinationSelect');

  const options = state.graph.nodes.map(n => `<option value="${n.id}">${n.id}</option>`).join('');

  originSelect.innerHTML = `<option value="">Selecciona nodo origen</option>${options}`;
  destSelect.innerHTML = `<option value="">Selecciona nodo destino</option>${options}`;

  if (state.originId) originSelect.value = state.originId;
  if (state.destinationId) destSelect.value = state.destinationId;

  renderNodesList();
}

function updateEdgeSelects() {
  renderEdgesList();
}

// ============ ALGORITMOS ============
async function handleRunAlgorithm() {
  if (state.graph.nodes.length === 0) {
    showNotification('No hay nodos en el grafo', 'error');
    return;
  }

  // Dijkstra requiere origen y destino
  if (state.algorithm === 'dijkstra') {
    if (!state.originId || !state.destinationId) {
      showNotification('Dijkstra requiere un origen y destino', 'warning');
      return;
    }
  }

  try {
    const result = await api.runAlgorithm({
      algorithm: state.algorithm,
      originId: state.originId,
      destinationId: state.destinationId,
      weightKey: state.weightKey
    });

    state.result = result;
    renderMap();
    drawResult();
    displayResult(result);
    showNotification(`Algoritmo ${state.algorithm} ejecutado`, 'success');

  } catch (error) {
    showNotification('Error al ejecutar algoritmo: ' + error.message, 'error');
  }
}

function displayResult(result) {
  const container = document.getElementById('resultContainer');

  if (!result) {
    container.innerHTML = '<p class="empty-state">Ejecuta un algoritmo para ver el resultado</p>';
    return;
  }

  const totalCost = result.totalCost || 0;
  const visitedCount = result.path ? result.path.length : result.edges ? result.edges.length : 0;

  container.innerHTML = `
    <div class="result-stats">
      <div><span>Algoritmo</span><strong>${state.algorithm}</strong></div>
      <div><span>Costo total</span><strong>${totalCost.toFixed(2)}</strong></div>
      <div><span>Elementos</span><strong>${visitedCount}</strong></div>
    </div>
    ${result.path ? `
      <div class="result-path">
        <strong>Ruta:</strong>
        <small>${result.path.join(' → ')}</small>
      </div>
    ` : ''}
  `;
}

// ============ IMPORT/EXPORT ============
function handleExportJSON() {
  const dataStr = JSON.stringify(state.graph, null, 2);
  const blob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `grafo-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);

  showNotification('Grafo exportado', 'success');
}

function handleImportJSON() {
  document.getElementById('fileInput').click();
}

async function handleFileImport(e) {
  const file = e.target.files[0];
  if (!file) return;

  try {
    const text = await file.text();
    const graph = JSON.parse(text);

    if (!graph.nodes || !graph.edges) {
      throw new Error('Formato JSON inválido. Se requiere "nodes" y "edges"');
    }

    state.graph = graph;
    await api.importGraph(graph);

    updateMetrics();
    updateNodeSelects();
    updateEdgeSelects();
    renderMap();
    drawResult();
    showNotification('Grafo importado exitosamente', 'success');

  } catch (error) {
    showNotification('Error al importar: ' + error.message, 'error');
  } finally {
    e.target.value = '';
  }
}

// ============ UTILITY ============
function toggleBuilderPanel() {
  document.getElementById('builderPanel').classList.toggle('active');
}
