# ChatGPT Clone with DeepSeek API

A full-stack ChatGPT clone built with React frontend, Express backend, and powered by DeepSeek AI API.

## Features

- 🤖 **AI-Powered Chat**: Uses DeepSeek's advanced language model
- 💬 **Real-time Messaging**: Smooth chat interface with message history
- 🎨 **Modern UI**: Beautiful gradient design with responsive layout
- 🔒 **Security**: Rate limiting, CORS protection, and input validation
- 📊 **Token Usage**: Displays token consumption for each response
- 📱 **Mobile Responsive**: Works perfectly on all device sizes
- ⚡ **Fast Setup**: Easy installation and configuration

## Tech Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Fast build tool and dev server
- **CSS3** - Custom styling with gradients and animations
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **DeepSeek API** - AI language model
- **Security Middleware** - Helmet, CORS, rate limiting

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- DeepSeek API key

## Quick Start

### 1. Clone and Setup

```bash
# Clone the repository
git clone <your-repo-url>
cd chatgpt-clone

# Install all dependencies
npm run install-all
```

### 2. Configure Environment

Copy the example environment file and add your DeepSeek API key:

```bash
# Copy environment example
cp .env.example .env

# Edit .env file with your API key
# DEEPSEEK_API_KEY=your_actual_api_key_here
```

### 3. Start Development Servers

```bash
# Start both frontend and backend concurrently
npm run dev
```

This will start:
- Frontend: http://localhost:3000
- Backend: http://localhost:3001

### 4. Alternative: Run Servers Separately

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

## API Configuration

### DeepSeek API Key

1. Get your API key from [DeepSeek Platform](https://platform.deepseek.com)
2. Add it to your `.env` file:

```env
DEEPSEEK_API_KEY=sk-your-actual-api-key-here
```

### Environment Variables

```env
# DeepSeek API Configuration
DEEPSEEK_API_KEY=your_deepseek_api_key
DEEPSEEK_API_URL=https://api.deepseek.com/v1/chat/completions

# Server Configuration
PORT=3001
NODE_ENV=development

# Frontend Configuration
VITE_API_URL=http://localhost:3001
```

## Project Structure

```
chatgpt-clone/
├── backend/
│   ├── controllers/     # Route controllers
│   ├── routes/          # API routes
│   ├── services/        # Business logic (DeepSeek integration)
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API services
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── index.html
│   └── package.json
├── .env                 # Environment variables
├── .env.example         # Environment template
└── package.json         # Root package.json
```

## API Endpoints

### Chat API

- **POST** `/api/chat` - Send a message to AI
  ```json
  {
    "message": "Hello, how are you?"
  }
  ```

- **GET** `/api/chat/history` - Get chat history (placeholder)

### Health Check

- **GET** `/health` - Server status

## Deployment

### Production Build

```bash
# Build frontend for production
cd frontend
npm run build

# The built files will be in frontend/dist/
```

### Environment Setup for Production

Update your `.env` file for production:

```env
NODE_ENV=production
VITE_API_URL=https://your-domain.com/api
```

### Deployment Options

1. **Traditional VPS/Server**:
   - Set up Node.js environment
   - Configure reverse proxy (nginx)
   - Use PM2 for process management

2. **Docker** (coming soon)
3. **Platform-as-a-Service**:
   - Heroku, Railway, Render
   - Vercel (frontend) + Railway (backend)

## Security Features

- ✅ **Rate Limiting**: 100 requests per 15 minutes per IP
- ✅ **CORS Protection**: Configured for specific origins
- ✅ **Input Validation**: Message length and type checking
- ✅ **Helmet.js**: Security headers
- ✅ **Error Handling**: Graceful error responses
- ✅ **API Key Protection**: Environment variable storage

## Development

### Adding New Features

1. Backend changes: Modify files in `backend/` directory
2. Frontend changes: Modify files in `frontend/src/` directory
3. Test both servers: `npm run dev`

### Code Style

- Use consistent indentation (2 spaces)
- Follow JavaScript/React best practices
- Add comments for complex logic
- Test API endpoints with tools like Postman

## Troubleshooting

### Common Issues

1. **Backend not starting**:
   - Check if port 3001 is available
   - Verify DeepSeek API key in `.env`
   - Check console for error messages

2. **Frontend connection issues**:
   - Ensure backend is running on port 3001
   - Check browser console for CORS errors
   - Verify `VITE_API_URL` in environment

3. **API key errors**:
   - Confirm API key is valid and active
   - Check DeepSeek API documentation for limits
   - Verify the key is correctly set in `.env`

### Debug Mode

Set `NODE_ENV=development` to see detailed error messages:

```bash
# In backend directory
NODE_ENV=development npm run dev
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Acknowledgments

- [DeepSeek](https://www.deepseek.com) for providing the AI API
- React and Express communities for excellent documentation
- ChatGPT for inspiration and design patterns

---

**Note**: This is a demonstration project. For production use, consider adding:
- User authentication
- Database persistence
- File upload support
- Advanced error monitoring
- Load balancing