const ContentModel = require('../models/contentModel');
const AnalyticsService = require('../services/analyticsService');
const fs = require('fs');
const pdfParse = require('pdf-parse');
const SkillExtractor = require('../services/skillExtractor');

class ContentController {
    static async uploadContent(req, res) {
        try {
            const { title, description, content_type, subject, topic } = req.body;
            const userId = req.user.userId;
            
            if (!title || !content_type) {
                return res.status(400).json({
                    success: false,
                    error: 'Title and content type are required'
                });
            }

            let filePath = null;
            let fullText = null;
            let skills = [];

            if (req.file) {
                filePath = req.file.path;
                
                if (req.file.mimetype === 'application/pdf') {
                    try {
                        const dataBuffer = fs.readFileSync(filePath);
                        const pdfData = await pdfParse(dataBuffer);
                        fullText = pdfData.text;
                        skills = SkillExtractor.extractSkills(fullText);
                    } catch (error) {
                        console.error('PDF parsing error:', error);
                    }
                }
            }

            const contentId = await ContentModel.uploadContent(
                title,
                description,
                content_type,
                filePath,
                userId,
                subject,
                topic,
                fullText,
                skills
            );

            await AnalyticsService.logAction(userId, 'upload', {
                content_id: contentId,
                content_type: content_type,
                subject: subject
            });

            res.status(201).json({
                success: true,
                message: 'Content uploaded successfully',
                data: {
                    id: contentId,
                    title,
                    description,
                    content_type,
                    subject,
                    topic,
                    skills: skills
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getAllContent(req, res) {
        try {
            const content = await ContentModel.getAllContent();
            res.status(200).json({
                success: true,
                data: content,
                count: content.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getContentById(req, res) {
        try {
            const { id } = req.params;
            const content = await ContentModel.getContentById(id);
            if (!content) {
                return res.status(404).json({
                    success: false,
                    error: 'Content not found'
                });
            }
            res.status(200).json({
                success: true,
                data: content
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async searchContent(req, res) {
        try {
            const { q } = req.query;
            if (!q) {
                return res.status(400).json({
                    success: false,
                    error: 'Search query is required'
                });
            }

            const results = await ContentModel.searchContent(q);
            
            await AnalyticsService.logAction(req.user.userId, 'search', {
                query: q,
                results: results.length
            });

            res.status(200).json({
                success: true,
                data: results,
                count: results.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
    static async deleteContent(req, res) {
        try {
            const { id } = req.params;
            const affected = await ContentModel.deleteContent(id);
            if (affected === 0) {
                return res.status(404).json({
                    success: false,
                    error: 'Content not found'
                });
            }
            res.status(200).json({
                success: true,
                message: 'Content deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getContentStats(req, res) {
        try {
            const stats = await ContentModel.getContentStats();
            res.status(200).json({
                success: true,
                data: stats
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = ContentController;