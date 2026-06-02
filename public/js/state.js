export const state = {
  graph: { nodes: [], edges: [] },
  originId: null,
  destinationId: null,
  algorithm: 'dijkstra',
  weightKey: 'distance',
  result: null,
  showGraph: true,
  showWeights: true,
  routeCoordinates: []
};

export function nodeById(id) {
  return state.graph.nodes.find((node) => node.id === id) || null;
}

export function edgeById(id) {
  return state.graph.edges.find((edge) => edge.id === id) || null;
}

export function addNode(node) {
  if (state.graph.nodes.find(n => n.id === node.id)) {
    throw new Error(`Nodo con ID ${node.id} ya existe`);
  }
  state.graph.nodes.push(node);
}

export function removeNode(nodeId) {
  state.graph.nodes = state.graph.nodes.filter(n => n.id !== nodeId);
  state.graph.edges = state.graph.edges.filter(e => e.sourceId !== nodeId && e.targetId !== nodeId);
}

export function addEdge(edge) {
  if (state.graph.edges.find(e => e.id === edge.id)) {
    throw new Error(`Arista con ID ${edge.id} ya existe`);
  }
  state.graph.edges.push(edge);
}

export function removeEdge(edgeId) {
  state.graph.edges = state.graph.edges.filter(e => e.id !== edgeId);
}

export function setSelection(kind, nodeId) {
  if (kind === 'origin') {
    state.originId = nodeId;
    if (state.destinationId === nodeId) state.destinationId = null;
  }
  if (kind === 'destination') {
    state.destinationId = nodeId;
    if (state.originId === nodeId) state.originId = null;
  }
}

export function resetSelection() {
  state.originId = null;
  state.destinationId = null;
  state.result = null;
}

export function clearGraph() {
  state.graph = { nodes: [], edges: [] };
  resetSelection();
}
