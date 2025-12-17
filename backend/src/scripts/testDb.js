import initSqlJs from 'sql.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, '../../data/database.db');

async function test() {
  console.log('Testing SQL.js setup...');
  
  const SQL = await initSqlJs();
  const db = new SQL.Database();
  
  db.run('CREATE TABLE test (id INTEGER PRIMARY KEY, name TEXT)');
  db.run('INSERT INTO test VALUES (1, "Hello")');
  
  const result = db.exec('SELECT * FROM test');
  console.log('Test result:', result);
  
  const data = db.export();
  fs.writeFileSync(dbPath, data);
  console.log('✅ Database test successful!');
}

test().catch(console.error);
