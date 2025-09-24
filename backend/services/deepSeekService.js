const axios = require('axios');

class DeepSeekService {
  constructor() {
    this.apiKey = process.env.DEEPSEEK_API_KEY;
    this.apiUrl = process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/v1/chat/completions';
    
    if (!this.apiKey) {
      throw new Error('DEEPSEEK_API_KEY is required in environment variables');
    }

    this.client = axios.create({
      baseURL: this.apiUrl,
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      timeout: 30000 // 30 seconds timeout
    });
  }

  async sendToDeepSeek(message, conversationId = null) {
    try {
      const messages = [
        {
          role: 'system',
          content: 'You are a helpful AI assistant. Provide clear, concise, and accurate responses.'
        },
        {
          role: 'user',
          content: message
        }
      ];

      const requestBody = {
        model: 'deepseek-chat',
        messages: messages,
        max_tokens: 2048,
        temperature: 0.7,
        stream: false
      };

      console.log('🤖 Sending request to DeepSeek API...');
      
      const response = await this.client.post('', requestBody);
      
      console.log('✅ DeepSeek API response received');
      
      return response.data;

    } catch (error) {
      console.error('DeepSeek API error:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      
      if (error.response?.data?.error) {
        throw new Error(`DeepSeek API: ${error.response.data.error.message || error.response.data.error}`);
      }
      
      throw error;
    }
  }

  // Method to handle streaming responses (for future implementation)
  async sendToDeepSeekStream(message, onChunk, onComplete) {
    // Placeholder for streaming implementation
    throw new Error('Streaming not implemented yet');
  }
}

module.exports = new DeepSeekService();