const db = require('../lib/db');

async function list(req, res) {
  try {
    const { q, category, minPrice, maxPrice } = req.query;
    const filter = {};
    if (q) filter.name = { $regex: q, $options: 'i' };
    if (category) filter.category = category;
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }
    const products = db.find('products', filter).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}

async function getById(req, res) {
  try {
    const product = db.findById('products', req.params.id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: 'Invalid id' });
  }
}

async function create(req, res) {
  try {
    const { name, description, price, imageUrl, category } = req.body;
    if (!name || price == null) return res.status(400).json({ error: 'name and price required' });
    const product = db.create('products', { name, description: description || '', price: Number(price), imageUrl: imageUrl || '', category: category || 'general' });
    res.status(201).json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

async function update(req, res) {
  try {
    const { name, description, price, imageUrl, category } = req.body;
    const payload = {};
    if (name !== undefined) payload.name = name;
    if (description !== undefined) payload.description = description;
    if (price !== undefined) payload.price = Number(price);
    if (imageUrl !== undefined) payload.imageUrl = imageUrl;
    if (category !== undefined) payload.category = category;
    const product = db.updateById('products', req.params.id, payload);
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json(product);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

async function remove(req, res) {
  try {
    const product = db.deleteById('products', req.params.id);
    if (!product) return res.status(404).json({ error: 'Not found' });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
}

module.exports = { list, getById, create, update, remove };
