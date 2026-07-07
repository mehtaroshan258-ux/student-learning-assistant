const express = require('express');
const router = express.Router();
const QuestionController = require('../controllers/questionController');
const { authenticate, authorize } = require('../middleware/auth');

router.post('/ask', authenticate, QuestionController.askQuestion);
router.get('/my', authenticate, QuestionController.getUserQuestions);
router.post('/practice', authenticate, QuestionController.generatePractice);

router.get('/', authenticate, authorize('admin'), QuestionController.getAllQuestions);
router.get('/pending', authenticate, authorize('admin'), QuestionController.getPendingQuestions);
router.get('/:id', authenticate, authorize('admin'), QuestionController.getQuestionById);

module.exports = router;