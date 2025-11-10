const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const User = require('../models/User');
const Product = require('../models/Product');

// For simplicity cart will be managed client-side; this endpoint can accept and return a server-side cart
router.post('/', auth, async (req, res) => {
  try {
    const { items } = req.body; // [{ productId, qty }]
    // Optionally validate product availability
    const detailed = await Promise.all(items.map(async (it)=>{
      const p = await Product.findById(it.productId);
      return { productId: p._id, name: p.name, price: p.price, qty: it.qty };
    }));
    res.json({ items: detailed });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
