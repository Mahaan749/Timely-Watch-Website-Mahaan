const express = require('express');
const { Feedback, Product } = require('../models');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// @desc    Create new feedback
// @route   POST /api/feedback
// @access  Private
router.post('/', protect, async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;

    // Check if product exists
    const product = await Product.findByPk(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Check if user already gave feedback for this product
    const existingFeedback = await Feedback.findOne({
      where: {
        userId: req.user.id,
        productId: productId,
      }
    });

    if (existingFeedback) {
      return res.status(400).json({ message: 'You have already reviewed this product' });
    }

    const feedback = await Feedback.create({
      userId: req.user.id,
      productId: productId,
      rating,
      comment,
    });

    res.status(201).json(feedback);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Create website feedback (requires login)
// @route   POST /api/feedback/website
// @access  Private
router.post('/website', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    
    // Check if user already gave website feedback
    const existingFeedback = await Feedback.findOne({
      where: {
        userId: req.user.id,
        type: 'website',
      }
    });

    if (existingFeedback) {
      return res.status(400).json({ message: 'You have already reviewed the website' });
    }

    const feedback = await Feedback.create({
      userId: req.user.id,
      type: 'website',
      rating,
      comment,
    });
    res.status(201).json(feedback);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get feedback for a product
// @route   GET /api/feedback/product/:productId
// @access  Public
router.get('/product/:productId', async (req, res) => {
  try {
    const feedback = await Feedback.findAll({
      where: { productId: req.params.productId },
      include: [
        {
          model: require('../models').User,
          as: 'user',
          attributes: ['username']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(feedback);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Get user's feedback
// @route   GET /api/feedback/myfeedback
// @access  Private
router.get('/myfeedback', protect, async (req, res) => {
  try {
    const feedback = await Feedback.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Product,
          as: 'product',
          attributes: ['name', 'image']
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    res.json(feedback);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Update feedback
// @route   PUT /api/feedback/:id
// @access  Private
router.put('/:id', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const feedback = await Feedback.findByPk(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Make sure user owns the feedback
    if (feedback.userId !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await feedback.update({
      rating: rating || feedback.rating,
      comment: comment || feedback.comment,
    });
    
    res.json(feedback);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @desc    Delete feedback
// @route   DELETE /api/feedback/:id
// @access  Private
router.delete('/:id', protect, async (req, res) => {
  try {
    const feedback = await Feedback.findByPk(req.params.id);

    if (!feedback) {
      return res.status(404).json({ message: 'Feedback not found' });
    }

    // Make sure user owns the feedback
    if (feedback.userId !== req.user.id) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await feedback.destroy();
    res.json({ message: 'Feedback removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 