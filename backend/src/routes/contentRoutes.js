const express = require('express');
const router = express.Router();
const ContentController = require('../controllers/contentController');
const { authenticate, authorize } = require('../middleware/auth');
const upload = require('../utils/fileUpload');

router.post(
    '/', authenticate,
    authorize('admin'),
    ContentController.uploadContent);

router.delete(
    '/:id',
    authenticate,
    authorize('admin'),
    ContentController.deleteContent
);

router.get(
    '/stats',
    authenticate,
    authorize('admin'),
    ContentController.getContentStats
);

router.get('/', authenticate, ContentController.getAllContent);
router.get('/search', authenticate, ContentController.searchContent);
router.get('/:id', authenticate, ContentController.getContentById);

module.exports = router;