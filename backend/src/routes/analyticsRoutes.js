const express = require('express');
const router = express.Router();
const AnalyticsController = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/me', authenticate, AnalyticsController.getUserAnalytics);
router.get('/overall', authenticate, authorize('admin'), AnalyticsController.getOverallAnalytics);
router.get('/leaderboard', authenticate, authorize('admin'), AnalyticsController.getLeaderboard);

module.exports = router;