const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');

const DATA_DIR = path.join(__dirname, '..', 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');

function ensureDB() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ users: [], products: [] }, null, 2), 'utf-8');
  }
}

ensureDB();

function readDB() {
  const raw = fs.readFileSync(DB_PATH, 'utf-8');
  return JSON.parse(raw);
}

function writeDB(db) {
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), 'utf-8');
}

function matchFilter(doc, filter = {}) {
  // supports shallow equality and $regex for strings, and price range via $gte/$lte
  for (const key of Object.keys(filter)) {
    const cond = filter[key];
    if (cond && typeof cond === 'object' && ('$regex' in cond)) {
      const re = new RegExp(cond.$regex, cond.$options || '');
      if (!re.test(doc[key] || '')) return false;
    } else if (cond && typeof cond === 'object' && ('$gte' in cond || '$lte' in cond)) {
      const val = Number(doc[key]);
      if ('$gte' in cond && !(val >= Number(cond.$gte))) return false;
      if ('$lte' in cond && !(val <= Number(cond.$lte))) return false;
    } else {
      if (doc[key] !== cond) return false;
    }
  }
  return true;
}

function collectionName(name) {
  if (!['users', 'products'].includes(name)) throw new Error('Unknown collection ' + name);
  return name;
}

const db = {
  health() {
    try {
      const data = readDB();
      return Boolean(data);
    } catch {
      return false;
    }
  },
  find(name, filter = {}) {
    const col = collectionName(name);
    const data = readDB();
    return data[col].filter(d => matchFilter(d, filter));
  },
  findOne(name, filter = {}) {
    return db.find(name, filter)[0] || null;
  },
  findById(name, id) {
    const col = collectionName(name);
    const data = readDB();
    return data[col].find(d => String(d.id) === String(id)) || null;
  },
  create(name, payload) {
    const col = collectionName(name);
    const data = readDB();
    const now = new Date().toISOString();
    const doc = { id: randomUUID(), createdAt: now, updatedAt: now, ...payload };
    data[col].push(doc);
    writeDB(data);
    return doc;
  },
  updateById(name, id, payload) {
    const col = collectionName(name);
    const data = readDB();
    const idx = data[col].findIndex(d => String(d.id) === String(id));
    if (idx === -1) return null;
    const now = new Date().toISOString();
    const updated = { ...data[col][idx], ...payload, id: data[col][idx].id, updatedAt: now };
    data[col][idx] = updated;
    writeDB(data);
    return updated;
  },
  deleteById(name, id) {
    const col = collectionName(name);
    const data = readDB();
    const idx = data[col].findIndex(d => String(d.id) === String(id));
    if (idx === -1) return null;
    const [removed] = data[col].splice(idx, 1);
    writeDB(data);
    return removed;
  }
};

module.exports = db;
