const pool = require('../config/database');

class ContentModel {
    static async uploadContent(title, description, contentType, filePath, uploadedBy, subject, topic, fullText, skills) {
        const [result] = await pool.query(
            `INSERT INTO content 
             (title, description, content_type, file_path, uploaded_by, subject, topic, full_text, extracted_skills) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [title, description, contentType, filePath, uploadedBy, subject, topic, fullText, JSON.stringify(skills)]
        );
        return result.insertId;
    }

    static async getAllContent() {
        const [rows] = await pool.query(
            `SELECT c.*, u.name as uploader_name 
             FROM content c 
             JOIN users u ON c.uploaded_by = u.id 
             ORDER BY c.created_at DESC`
        );
        return rows;
    }

    static async getContentById(id) {
        const [rows] = await pool.query(
            `SELECT c.*, u.name as uploader_name 
             FROM content c 
             JOIN users u ON c.uploaded_by = u.id 
             WHERE c.id = ?`,
            [id]
        );
        return rows[0];
    }

    static async getContentBySubject(subject) {
        const [rows] = await pool.query(
            `SELECT c.*, u.name as uploader_name 
             FROM content c 
             JOIN users u ON c.uploaded_by = u.id 
             WHERE c.subject LIKE ? 
             ORDER BY c.created_at DESC`,
            [`%${subject}%`]
        );
        return rows;
    }

    static async searchContent(keyword) {
        const searchTerm = `%${keyword}%`;
        const [rows] = await pool.query(
            `SELECT c.*, u.name as uploader_name 
             FROM content c 
             JOIN users u ON c.uploaded_by = u.id 
             WHERE c.title LIKE ? 
             OR c.description LIKE ? 
             OR c.subject LIKE ? 
             OR c.topic LIKE ?
             OR c.full_text LIKE ?
             ORDER BY c.created_at DESC`,
            [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm]
        );
        return rows;
    }

    static async deleteContent(id) {
        const [result] = await pool.query(
            'DELETE FROM content WHERE id = ?',
            [id]
        );
        return result.affectedRows;
    }

    static async getContentStats() {
        const [total] = await pool.query(
            'SELECT COUNT(*) as total FROM content'
        );
        const [byType] = await pool.query(
            'SELECT content_type, COUNT(*) as count FROM content GROUP BY content_type'
        );
        return {
            total: total[0].total || 0,
            byType: byType
        };
    }
}

module.exports = ContentModel;