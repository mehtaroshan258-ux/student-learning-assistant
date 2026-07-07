const pool = require('../config/database');

class QuestionModel {
    static async askQuestion(userId, question, contentIds = []) {
        const [result] = await pool.query(
            'INSERT INTO questions (user_id, question, content_ids, status) VALUES (?, ?, ?, ?)',
            [userId, question, JSON.stringify(contentIds), 'pending']
        );
        return result.insertId;
    }

    static async answerQuestion(id, answer) {
        const [result] = await pool.query(
            'UPDATE questions SET answer = ?, status = ?, answered_at = NOW() WHERE id = ?',
            [answer, 'answered', id]
        );
        return result.affectedRows;
    }

    static async getQuestionsByUser(userId) {
        const [rows] = await pool.query(
            'SELECT * FROM questions WHERE user_id = ? ORDER BY asked_at DESC',
            [userId]
        );
        return rows;
    }

    static async getAllQuestions() {
        const [rows] = await pool.query(
            `SELECT q.*, u.name as user_name 
             FROM questions q 
             JOIN users u ON q.user_id = u.id 
             ORDER BY q.asked_at DESC`
        );
        return rows;
    }

    static async getPendingQuestions() {
        const [rows] = await pool.query(
            `SELECT q.*, u.name as user_name 
             FROM questions q 
             JOIN users u ON q.user_id = u.id 
             WHERE q.status = 'pending' 
             ORDER BY q.asked_at ASC`
        );
        return rows;
    }

    static async getQuestionById(id) {
        const [rows] = await pool.query(
            `SELECT q.*, u.name as user_name 
             FROM questions q 
             JOIN users u ON q.user_id = u.id 
             WHERE q.id = ?`,
            [id]
        );
        return rows[0];
    }

    static async getQuestionStats() {
        const [total] = await pool.query(
            'SELECT COUNT(*) as total FROM questions'
        );
        const [answered] = await pool.query(
            'SELECT COUNT(*) as answered FROM questions WHERE status = "answered"'
        );
        const [pending] = await pool.query(
            'SELECT COUNT(*) as pending FROM questions WHERE status = "pending"'
        );
        return {
            total: total[0].total || 0,
            answered: answered[0].answered || 0,
            pending: pending[0].pending || 0
        };
    }
}

module.exports = QuestionModel;