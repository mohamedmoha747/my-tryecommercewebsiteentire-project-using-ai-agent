const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Product = require('../models/Product');

dotenv.config();

async function seed(){
  await mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to DB');

  // Clear
  await User.deleteMany({});
  await Product.deleteMany({});

  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = new User({ name: 'Admin', email: 'admin@techbazaar.com', password: adminPassword, role: 'admin' });
  await admin.save();

  const products = [
    { name: 'UltraBook Pro 14', category: 'laptop', brand: 'ComputeX', price: 1299, image: '', description: 'Lightweight performance laptop', countInStock: 10 },
    { name: 'Gaming Beast 17', category: 'laptop', brand: 'GigaPlay', price: 1799, image: '', description: 'High-end gaming laptop', countInStock: 5 },
    { name: 'SmartPhone Alpha', category: 'mobile', brand: 'Telco', price: 799, image: '', description: 'Flagship smartphone', countInStock: 20 },
    { name: 'BudgetPhone One', category: 'mobile', brand: 'ValueCorp', price: 199, image: '', description: 'Affordable smartphone', countInStock: 50 }
  ];

  await Product.insertMany(products);
  console.log('Seeded admin and products');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
