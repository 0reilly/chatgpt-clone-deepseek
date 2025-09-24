const deepSeekService = require('../services/deepSeekService');

const chatController = {
  async sendMessage(req, res) {
    try {
      const { message, conversationId } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({
          error: 'Message is required and must be a string'
        });
      }

      // Validate message length
      if (message.length > 4000) {
        return res.status(400).json({
          error: 'Message too long. Maximum 4000 characters allowed.'
        });
      }

      console.log(`📨 Received message: ${message.substring(0, 100)}...`);

      const response = await deepSeekService.sendToDeepSeek(message, conversationId);
      
      res.json({
        success: true,
        response: response.choices[0].message.content,
        usage: response.usage,
        conversationId: conversationId || 'default'
      });

    } catch (error) {
      console.error('Chat controller error:', error);
      
      if (error.response?.status === 401) {
        return res.status(401).json({
          error: 'Invalid API key. Please check your DeepSeek API configuration.'
        });
      }
      
      if (error.response?.status === 429) {
        return res.status(429).json({
          error: 'Rate limit exceeded. Please try again later.'
        });
      }
      
      res.status(500).json({
        error: 'Failed to process message',
        message: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
      });
    }
  },

  async getChatHistory(req, res) {
    try {
      // Placeholder for future chat history implementation
      res.json({
        message: 'Chat history endpoint - implement database storage for persistent conversations',
        history: []
      });
    } catch (error) {
      console.error('Chat history error:', error);
      res.status(500).json({
        error: 'Failed to retrieve chat history'
      });
    }
  }
};

module.exports = chatController;