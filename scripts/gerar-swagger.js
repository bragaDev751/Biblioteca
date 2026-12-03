// Gera o swagger.json na raiz a partir de src/docs/openapi.js
const fs = require('fs');
const path = require('path');
const doc = require('../src/docs/openapi');
fs.writeFileSync(path.join(__dirname, '..', 'swagger.json'), JSON.stringify(doc, null, 2));
console.log('swagger.json gerado');
