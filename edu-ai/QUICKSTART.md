# 🚀 Quick Start Guide

Get your EduAI assistant up and running in minutes!

## Installation & Setup

### 1. Install Dependencies
```bash
cd edu-ai
npm install
```

### 2. Run the Application
```bash
npm run dev
```

### 3. Open in Browser
Navigate to [http://localhost:3000](http://localhost:3000)

That's it! The application is now running with built-in educational responses.

## Optional: Enable Full AI Capabilities

To use OpenAI's GPT models for more advanced responses:

### 1. Get an API Key
- Visit [OpenAI Platform](https://platform.openai.com/api-keys)
- Sign up or log in
- Create a new API key

### 2. Configure Environment
```bash
# Create environment file
cp .env.example .env.local

# Edit .env.local and add your key
OPENAI_API_KEY=sk-your-actual-api-key-here
```

### 3. Restart the Server
```bash
# Stop the current server (Ctrl+C)
# Start it again
npm run dev
```

## Usage Tips

### Example Questions to Try:

**Science & Math:**
- "Explain photosynthesis in simple terms"
- "Solve this equation: 3x - 7 = 14"
- "What is the Pythagorean theorem?"

**Programming:**
- "Write a JavaScript function to reverse a string"
- "Explain what recursion is with an example"
- "How do I sort an array in Python?"

**Study Skills:**
- "What are the best ways to prepare for exams?"
- "How can I improve my concentration while studying?"
- "Explain the Pomodoro technique"

**General Learning:**
- "What caused World War I?"
- "Explain how photosynthesis works"
- "What is machine learning?"

## Features to Explore

✅ **Multiple Conversations** - Click "New Conversation" to start fresh topics
✅ **Conversation History** - Access previous chats from the sidebar
✅ **Code Examples** - Get syntax-highlighted code in responses
✅ **Math Equations** - View beautifully rendered mathematical formulas
✅ **Markdown Formatting** - Enjoy rich text formatting in responses
✅ **Dark Mode** - Automatically adapts to your system theme

## Keyboard Shortcuts

- **Enter** - Send message
- **Shift + Enter** - New line in message
- **Esc** - Close sidebar (mobile)

## Troubleshooting

### Port Already in Use
If port 3000 is busy, use a different port:
```bash
npm run dev -- -p 3001
```

### Build Errors
Clear cache and rebuild:
```bash
rm -rf .next
npm run build
```

### API Key Not Working
- Verify the key is correct in `.env.local`
- Ensure the file is in the project root
- Restart the development server
- Check your OpenAI account has credits

## Production Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Deploy to Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render
- DigitalOcean App Platform

## Need Help?

- 📖 Read the full [README.md](./README.md)
- 🐛 Report issues on GitHub
- 💬 Check the Next.js documentation

---

Happy Learning! 🎓
