const AnalyticsService = require('../services/analyticsService');
const UserModel = require('../models/userModel');

class AnalyticsController {
    static async getUserAnalytics(req, res) {
        try {
            const userId = req.user.userId;
            const analytics = await AnalyticsService.getUserAnalytics(userId);
            const stats = await UserModel.getUserStats(userId);
            
            res.status(200).json({
                success: true,
                data: {
                    ...analytics,
                    stats: stats
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getOverallAnalytics(req, res) {
        try {
            const overall = await AnalyticsService.getOverallAnalytics();
            const byType = await AnalyticsService.getActivityByType();
            const leaderboard = await AnalyticsService.getLeaderboard();
            
            res.status(200).json({
                success: true,
                data: {
                    overall: overall,
                    byType: byType,
                    leaderboard: leaderboard
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getLeaderboard(req, res) {
        try {
            const limit = parseInt(req.query.limit) || 10;
            const leaderboard = await AnalyticsService.getLeaderboard(limit);
            res.status(200).json({
                success: true,
                data: leaderboard
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = AnalyticsController;