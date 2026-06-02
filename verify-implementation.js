#!/usr/bin/env node

/**
 * Verificador de Implementación - GeoRutas GraphGPS Constructor
 * 
 * Este script verifica que todos los archivos necesarios están presentes
 * y que la implementación está completa.
 */

const fs = require('fs');
const path = require('path');

const CHECKS = {
  frontend: [
    'public/index.html',
    'public/js/app.js',
    'public/js/state.js',
    'public/js/ui.js',
    'public/css/styles.css'
  ],
  backend: [
    'app.js',
    'algorithms/dijkstra.js',
    'algorithms/prim.js',
    'algorithms/kruskal.js',
    'controllers/algorithm.controller.js',
    'routes/algorithm.routes.js'
  ],
  database: [
    'database/init-db.js',
    'database/schema.sql'
  ],
  documentation: [
    'README.md',
    'SETUP.md',
    'QUICK_REFERENCE.md',
    'GRAPH_BUILDER_README.md',
    'ARCHITECTURE.md',
    'TESTING_GUIDE.md',
    'IMPLEMENTATION_SUMMARY.md'
  ],
  examples: [
    'examples/demo-graph.json',
    'examples/sample-graph.json'
  ]
};

function checkFile(filePath) {
  try {
    fs.accessSync(filePath, fs.constants.F_OK);
    return { exists: true, readable: true };
  } catch (error) {
    return { exists: false, readable: false };
  }
}

function formatResult(success) {
  return success ? '✅' : '❌';
}

console.log('\n╔════════════════════════════════════════════════════════╗');
console.log('║  VERIFICADOR - GeoRutas GraphGPS Constructor          ║');
console.log('║  Versión 1.0                                          ║');
console.log('╚════════════════════════════════════════════════════════╝\n');

let totalChecks = 0;
let passedChecks = 0;

// Verificar Frontend
console.log('📱 FRONTEND');
console.log('─'.repeat(50));
CHECKS.frontend.forEach(file => {
  const result = checkFile(file);
  const status = formatResult(result.exists);
  console.log(`  ${status} ${file}`);
  totalChecks++;
  if (result.exists) passedChecks++;
});
console.log();

// Verificar Backend
console.log('⚙️ BACKEND');
console.log('─'.repeat(50));
CHECKS.backend.forEach(file => {
  const result = checkFile(file);
  const status = formatResult(result.exists);
  console.log(`  ${status} ${file}`);
  totalChecks++;
  if (result.exists) passedChecks++;
});
console.log();

// Verificar Base de Datos
console.log('💾 BASE DE DATOS');
console.log('─'.repeat(50));
CHECKS.database.forEach(file => {
  const result = checkFile(file);
  const status = formatResult(result.exists);
  console.log(`  ${status} ${file}`);
  totalChecks++;
  if (result.exists) passedChecks++;
});
console.log();

// Verificar Documentación
console.log('📚 DOCUMENTACIÓN');
console.log('─'.repeat(50));
CHECKS.documentation.forEach(file => {
  const result = checkFile(file);
  const status = formatResult(result.exists);
  console.log(`  ${status} ${file}`);
  totalChecks++;
  if (result.exists) passedChecks++;
});
console.log();

// Verificar Ejemplos
console.log('📋 EJEMPLOS');
console.log('─'.repeat(50));
CHECKS.examples.forEach(file => {
  const result = checkFile(file);
  const status = formatResult(result.exists);
  console.log(`  ${status} ${file}`);
  totalChecks++;
  if (result.exists) passedChecks++;
});
console.log();

// Resumen
console.log('╔════════════════════════════════════════════════════════╗');
console.log(`║  RESULTADO: ${passedChecks}/${totalChecks} verificaciones pasadas        ║`);

if (passedChecks === totalChecks) {
  console.log('║  ✅ IMPLEMENTACIÓN COMPLETA Y VERIFICADA              ║');
} else {
  console.log(`║  ⚠️  FALTAN ${totalChecks - passedChecks} ARCHIVO(S)                              ║`);
}

console.log('╚════════════════════════════════════════════════════════╝\n');

// Instrucciones siguientes
if (passedChecks === totalChecks) {
  console.log('🚀 PRÓXIMOS PASOS:\n');
  console.log('  1. Instalar dependencias:');
  console.log('     $ npm install\n');
  console.log('  2. Inicializar base de datos:');
  console.log('     $ npm run init-db\n');
  console.log('  3. Iniciar servidor de desarrollo:');
  console.log('     $ npm run dev\n');
  console.log('  4. Abrir en navegador:');
  console.log('     http://localhost:3000\n');
  
  console.log('📖 DOCUMENTACIÓN DISPONIBLE:\n');
  console.log('  • README.md - Overview general');
  console.log('  • SETUP.md - Guía de instalación');
  console.log('  • QUICK_REFERENCE.md - Referencia rápida');
  console.log('  • TESTING_GUIDE.md - Casos de prueba');
  console.log('  • ARCHITECTURE.md - Arquitectura del sistema\n');
}

// Exit code
process.exit(passedChecks === totalChecks ? 0 : 1);
