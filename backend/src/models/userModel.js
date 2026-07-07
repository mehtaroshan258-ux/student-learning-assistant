const pool = require('../config/database');

class UserModel {
    static async createUser(name, email, password, role = 'student') {
        const [result] = await pool.query(
            'INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            [name, email, password, role]
        );
        return result.insertId;
    }

    static async getUserByEmail(email) {
        const [rows] = await pool.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0];
    }

    static async getUserById(id) {
        const [rows] = await pool.query(
            'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0];
    }

    static async getAllUsers() {
        const [rows] = await pool.query(
            'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
        );
        return rows;
    }

    static async updateUserRole(id, role) {
        const [result] = await pool.query(
            'UPDATE users SET role = ? WHERE id = ?',
            [role, id]
        );
        return result.affectedRows;
    }

    static async deleteUser(id) {
        const [result] = await pool.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );
        return result.affectedRows;
    }

    static async getUserStats(id) {
        const [questions] = await pool.query(
            'SELECT COUNT(*) as total_questions FROM questions WHERE user_id = ?',
            [id]
        );
        const [contents] = await pool.query(
            'SELECT COUNT(*) as total_uploads FROM content WHERE uploaded_by = ?',
            [id]
        );
        return {
            total_questions: questions[0].total_questions || 0,
            total_uploads: contents[0].total_uploads || 0
        };
    }
}

module.exports = UserModel;