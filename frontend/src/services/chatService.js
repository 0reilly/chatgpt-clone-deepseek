import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

class ChatService {
  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    // Add response interceptor for error handling
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('API Error:', error)
        
        if (error.code === 'ECONNREFUSED') {
          throw new Error('Cannot connect to server. Please make sure the backend is running.')
        }
        
        if (error.response?.status === 401) {
          throw new Error('Authentication failed. Please check your API configuration.')
        }
        
        if (error.response?.status === 429) {
          throw new Error('Rate limit exceeded. Please wait a moment before sending another message.')
        }
        
        if (error.response?.data?.error) {
          throw new Error(error.response.data.error)
        }
        
        throw new Error(error.message || 'Failed to send message')
      }
    )
  }

  async sendMessage(message) {
    try {
      const response = await this.client.post('/api/chat', {
        message: message
      })
      
      return response.data
    } catch (error) {
      console.error('Send message error:', error)
      throw error
    }
  }

  async getChatHistory() {
    try {
      const response = await this.client.get('/api/chat/history')
      return response.data
    } catch (error) {
      console.error('Get chat history error:', error)
      throw error
    }
  }

  // Health check method
  async checkHealth() {
    try {
      const response = await this.client.get('/health')
      return response.data
    } catch (error) {
      console.error('Health check error:', error)
      throw error
    }
  }
}

export const chatService = new ChatService()