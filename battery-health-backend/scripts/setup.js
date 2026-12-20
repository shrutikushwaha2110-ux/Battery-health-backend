const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const dir = path.join(__dirname, '..');
const template = fs.readFileSync(path.join(dir, '.env.example'), 'utf8');
const env = template.replace(/^SESSION_SIGNING_KEY=$/m, 'SESSION_SIGNING_KEY=' + crypto.randomBytes(32).toString('hex'));
// Never overwrite a developer's existing database connection or key.
fs.writeFileSync(path.join(dir, '.env'), env, { flag: 'wx', mode: 0o600 });
console.log('Created private .env. Review the database connection before starting the API.');
