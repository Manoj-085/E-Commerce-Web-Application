const express = require('express');
const router = express.Router();
const { register, login, getProfile, updateProfile } = require('../controllers/nedbAuthController');
const { protect } = require('../middleware/nedbAuth');

router.post('/register', register);
router.post('/login', login);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);

module.exports = router;
