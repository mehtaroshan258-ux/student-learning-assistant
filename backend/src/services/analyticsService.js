const AnalyticsModel = require('../models/analyticsModel');

class AnalyticsService {
    static async logAction(userId, actionType, details = {}) {
        try {
            return await AnalyticsModel.logAction(userId, actionType, details);
        } catch (error) {
            console.error('Analytics log error:', error);
            return null;
        }
    }

    static async getUserAnalytics(userId) {
        try {
            return await AnalyticsModel.getUserAnalytics(userId);
        } catch (error) {
            throw new Error(`Failed to get user analytics: ${error.message}`);
        }
    }

    static async getOverallAnalytics() {
        try {
            return await AnalyticsModel.getOverallAnalytics();
        } catch (error) {
            throw new Error(`Failed to get overall analytics: ${error.message}`);
        }
    }

    static async getActivityByType() {
        try {
            return await AnalyticsModel.getActivityByType();
        } catch (error) {
            throw new Error(`Failed to get activity by type: ${error.message}`);
        }
    }

    static async getLeaderboard(limit = 10) {
        try {
            return await AnalyticsModel.getLeaderboard(limit);
        } catch (error) {
            throw new Error(`Failed to get leaderboard: ${error.message}`);
        }
    }
}

module.exports = AnalyticsService;