const pool = require('../config/database');

class AnalyticsModel {
    static async logAction(userId, actionType, details = {}) {
        const [result] = await pool.query(
            'INSERT INTO analytics (user_id, action_type, action_details) VALUES (?, ?, ?)',
            [userId, actionType, JSON.stringify(details)]
        );
        return result.insertId;
    }

    static async getUserAnalytics(userId) {
        const [actions] = await pool.query(
            `SELECT action_type, COUNT(*) as count 
             FROM analytics 
             WHERE user_id = ? 
             GROUP BY action_type`,
            [userId]
        );
        
        const [daily] = await pool.query(
            `SELECT DATE(created_at) as date, COUNT(*) as count 
             FROM analytics 
             WHERE user_id = ? 
             GROUP BY DATE(created_at) 
             ORDER BY date DESC 
             LIMIT 7`,
            [userId]
        );

        return {
            actions: actions,
            daily: daily
        };
    }

    static async getOverallAnalytics() {
        const [totalUsers] = await pool.query(
            'SELECT COUNT(*) as total FROM users'
        );
        const [totalContent] = await pool.query(
            'SELECT COUNT(*) as total FROM content'
        );
        const [totalQuestions] = await pool.query(
            'SELECT COUNT(*) as total FROM questions'
        );
        const [todayActivity] = await pool.query(
            `SELECT COUNT(*) as today 
             FROM analytics 
             WHERE DATE(created_at) = CURDATE()`
        );

        return {
            totalUsers: totalUsers[0].total || 0,
            totalContent: totalContent[0].total || 0,
            totalQuestions: totalQuestions[0].total || 0,
            todayActivity: todayActivity[0].today || 0
        };
    }

    static async getActivityByType() {
        const [rows] = await pool.query(
            'SELECT action_type, COUNT(*) as count FROM analytics GROUP BY action_type'
        );
        return rows;
    }

    static async getLeaderboard(limit = 10) {
        const [rows] = await pool.query(
            `SELECT u.name, COUNT(a.id) as activity_count 
             FROM users u 
             LEFT JOIN analytics a ON u.id = a.user_id 
             GROUP BY u.id, u.name 
             ORDER BY activity_count DESC 
             LIMIT ?`,
            [limit]
        );
        return rows;
    }
}

module.exports = AnalyticsModel;