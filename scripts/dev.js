#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Iniciando Trivia Master...\n');

// Verificar que estamos en el directorio correcto
if (!fs.existsSync('package.json')) {
  console.error('❌ Error: No se encontró package.json. Asegúrate de estar en el directorio del proyecto.');
  process.exit(1);
}

// Verificar que node_modules existe
if (!fs.existsSync('node_modules')) {
  console.log('📦 Instalando dependencias...');
  try {
    execSync('npm install', { stdio: 'inherit' });
  } catch (error) {
    console.error('❌ Error instalando dependencias:', error.message);
    process.exit(1);
  }
}

console.log('✅ Dependencias instaladas correctamente');
console.log('🎯 Iniciando servidor de desarrollo...\n');

// Iniciar el servidor de Expo
try {
  execSync('npx expo start', { stdio: 'inherit' });
} catch (error) {
  console.error('❌ Error iniciando el servidor:', error.message);
  process.exit(1);
}

