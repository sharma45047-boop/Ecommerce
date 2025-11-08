const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const db = require('../lib/db');

dotenv.config();

async function run() {
  // Admin user from env or defaults
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPwd = process.env.ADMIN_PASSWORD || 'Admin@123';

  const existingAdmin = db.findOne('users', { email: adminEmail });
  if (!existingAdmin) {
    const hash = await bcrypt.hash(adminPwd, 10);
    const admin = db.create('users', { name: 'Admin', email: adminEmail, password: hash, role: 'admin' });
    console.log('Created admin user:', adminEmail, '(password:', adminPwd + ')');
  } else {
    console.log('Admin user already exists:', adminEmail);
  }

  // Sample products if empty
  const products = db.find('products', {});
  if (products.length === 0) {
    const items = [
      { name: 'Classic Tee', description: 'Comfortable cotton t-shirt', price: 499, imageUrl: '', category: 'clothing' },
      { name: 'Sports Shoes', description: 'Lightweight running shoes', price: 2499, imageUrl: '', category: 'footwear' },
      { name: 'Smart Watch', description: 'Fitness tracking smartwatch', price: 3999, imageUrl: '', category: 'electronics' },
      { name: 'Backpack', description: 'Spacious everyday backpack', price: 1299, imageUrl: '', category: 'accessories' },
      { name: 'Sunglasses', description: 'UV protection stylish shades', price: 799, imageUrl: '', category: 'accessories' }
    ];
    items.forEach(p => db.create('products', p));
    console.log('Inserted sample products:', items.length);
  } else {
    console.log('Products already exist:', products.length);
  }

  console.log('Seeding complete');
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
