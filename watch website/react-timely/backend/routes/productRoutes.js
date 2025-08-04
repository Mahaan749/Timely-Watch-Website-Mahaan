const express = require('express');
const { Product } = require('../models');
const { protect } = require('../middleware/auth');
const { Op } = require('sequelize');

const router = express.Router();

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, style, color, minPrice, maxPrice } = req.query;
    
    let whereClause = {};
    
    if (category) whereClause.category = category;
    if (style) whereClause.style = style;
    if (color) whereClause.color = color;
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price[Op.gte] = Number(minPrice);
      if (maxPrice) whereClause.price[Op.lte] = Number(maxPrice);
    }

    const products = await Product.findAll({ where: whereClause });
    res.json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { name, category, style, color, price, image, description } = req.body;

    const product = await Product.create({
      name,
      category,
      style,
      color,
      price,
      image,
      description,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      await product.update({
        name: req.body.name || product.name,
        category: req.body.category || product.category,
        style: req.body.style || product.style,
        color: req.body.color || product.color,
        price: req.body.price || product.price,
        image: req.body.image || product.image,
        description: req.body.description || product.description,
        inStock: req.body.inStock !== undefined ? req.body.inStock : product.inStock,
      });
      
      res.json(product);
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const product = await Product.findByPk(req.params.id);

    if (product) {
      await product.destroy();
      res.json({ message: 'Product removed' });
    } else {
      res.status(404).json({ message: 'Product not found' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 