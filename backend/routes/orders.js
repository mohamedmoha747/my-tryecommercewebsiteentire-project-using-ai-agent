const express = require('express');
const router = express.Router();
const { auth, adminOnly } = require('../middleware/auth');
const Order = require('../models/Order');

// Create order
router.post('/', auth, async (req, res) => {
  try {
    const { items, totalAmount } = req.body;
    const order = new Order({ userId: req.user.id, items, totalAmount });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get orders for current user
router.get('/my', auth, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user.id }).populate('userId', 'name email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Admin: get all orders
router.get('/', auth, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'name email');
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
