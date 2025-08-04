const express = require('express');
const { adminLogin, getAllOrders, getAllUsers, getAllReviews, getAllLoginEvents, getAllRegisterEvents } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/login', adminLogin);
router.get('/orders', protect, admin, getAllOrders);
router.get('/users', protect, admin, getAllUsers);
router.get('/reviews', protect, admin, getAllReviews);
router.get('/logins', protect, admin, getAllLoginEvents);
router.get('/registers', protect, admin, getAllRegisterEvents);

module.exports = router; 