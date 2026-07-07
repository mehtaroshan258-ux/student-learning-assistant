const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/register', AuthController.register);
router.post('/login', AuthController.login);
router.get('/me', authenticate, AuthController.getCurrentUser);
router.get('/users', authenticate, authorize('admin'), AuthController.getAllUsers);

module.exports = router;