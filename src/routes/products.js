const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/authMiddleware');

// listar
router.get('/', async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ver 1
router.get('/:id', async (req, res) => {
  const prod = await Product.findById(req.params.id);
  if (!prod) return res.status(404).json({ message: 'No encontrado' });
  res.json(prod);
});

// crear
router.post('/', auth, async (req, res) => {
  const { name, description, price, stock } = req.body;
  const prod = new Product({ name, description, price, stock });
  await prod.save();
  res.status(201).json({ message: 'Producto creado', prod });
});

// actualizar
router.put('/:id', auth, async (req, res) => {
  const prod = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!prod) return res.status(404).json({ message: 'No encontrado' });
  res.json({ message: 'Actualizado', prod });
});

// eliminar
router.delete('/:id', auth, async (req, res) => {
  const prod = await Product.findByIdAndDelete(req.params.id);
  if (!prod) return res.status(404).json({ message: 'No encontrado' });
  res.json({ message: 'Eliminado' });
});

module.exports = router;
