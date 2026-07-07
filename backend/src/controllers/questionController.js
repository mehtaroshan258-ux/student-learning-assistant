const QuestionModel = require('../models/questionModel');
const ContentModel = require('../models/contentModel');
const AIService = require('../services/aiService');
const AnalyticsService = require('../services/analyticsService');

class QuestionController {
    static async askQuestion(req, res) {
        try {
            const { question, content_ids } = req.body;
            const userId = req.user.userId;
            
            if (!question) {
                return res.status(400).json({
                    success: false,
                    error: 'Question is required'
                });
            }

            const questionId = await QuestionModel.askQuestion(
                userId,
                question,
                content_ids || []
            );

            const aiResponse = await AIService.answerQuestion(question, content_ids || []);
            
            await QuestionModel.answerQuestion(questionId, aiResponse.answer);

            await AnalyticsService.logAction(userId, 'question', {
                question_id: questionId,
                question: question,
                sources: aiResponse.sources
            });

            res.status(201).json({
                success: true,
                message: 'Question answered',
                data: {
                    id: questionId,
                    question: question,
                    answer: aiResponse.answer,
                    sources: aiResponse.sources
                }
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getUserQuestions(req, res) {
        try {
            const userId = req.user.userId;
            const questions = await QuestionModel.getQuestionsByUser(userId);
            res.status(200).json({
                success: true,
                data: questions,
                count: questions.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getAllQuestions(req, res) {
        try {
            const questions = await QuestionModel.getAllQuestions();
            res.status(200).json({
                success: true,
                data: questions,
                count: questions.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getPendingQuestions(req, res) {
        try {
            const questions = await QuestionModel.getPendingQuestions();
            res.status(200).json({
                success: true,
                data: questions,
                count: questions.length
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async getQuestionById(req, res) {
        try {
            const { id } = req.params;
            const question = await QuestionModel.getQuestionById(id);
            if (!question) {
                return res.status(404).json({
                    success: false,
                    error: 'Question not found'
                });
            }
            res.status(200).json({
                success: true,
                data: question
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }

    static async generatePractice(req, res) {
        try {
            const { topic, count = 5 } = req.body;
            
            if (!topic) {
                return res.status(400).json({
                    success: false,
                    error: 'Topic is required'
                });
            }

            const questions = await AIService.generatePracticeQuestions(topic, count);
            
            res.status(200).json({
                success: true,
                data: questions
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: error.message
            });
        }
    }
}

module.exports = QuestionController;