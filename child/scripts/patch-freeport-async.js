const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', 'node_modules', 'freeport-async', 'index.js');

if (!fs.existsSync(target)) {
  process.exit(0);
}

const source = fs.readFileSync(target, 'utf8');

if (source.includes('MAX_PORT')) {
  process.exit(0);
}

const patched = source
  .replace(
    'const DEFAULT_PORT_RANGE_START = 11000;',
    'const DEFAULT_PORT_RANGE_START = 11000;\nconst MAX_PORT = 65535;'
  )
  .replace(
    '    var awaitables = [];\n    for (var i = 0; i < rangeSize; i++) {',
    '    if (lowPort + rangeSize - 1 > MAX_PORT) {\n      return reject(new Error("No available ports in range"));\n    }\n    var awaitables = [];\n    for (var i = 0; i < rangeSize; i++) {'
  );

fs.writeFileSync(target, patched);
