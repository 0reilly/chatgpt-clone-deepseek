const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');

// POST /api/chat - Send a message to DeepSeek API
router.post('/', chatController.sendMessage);

// GET /api/chat/history - Get chat history (placeholder for future implementation)
router.get('/history', chatController.getChatHistory);

module.exports = router;