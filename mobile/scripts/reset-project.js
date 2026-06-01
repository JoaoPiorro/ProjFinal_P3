const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const appDir = path.join(root, 'app');
const backupDir = path.join(root, 'app-example-backup');

if (fs.existsSync(backupDir)) {
  console.log(' Pasta app-example-backup já existe. A resetar não é necessário.');
  process.exit(0);
}

fs.renameSync(appDir, backupDir);
console.log('✅ Pasta app movida para app-example-backup');
console.log('ℹ️  Cria uma nova pasta app/ e começa de novo.');
