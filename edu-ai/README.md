# 🎓 EduAI - AI Educational Assistant

An intelligent, ChatGPT-like educational assistant built with Next.js, designed to help students learn, understand concepts, and solve problems across various subjects.

## ✨ Features

- 💬 **Interactive Chat Interface** - Clean, modern UI similar to ChatGPT
- 📚 **Educational Focus** - Specialized responses for learning and teaching
- 🎨 **Markdown Support** - Rich text formatting for better readability
- 💻 **Code Highlighting** - Syntax highlighting for programming examples
- 🧮 **Math Rendering** - LaTeX support for mathematical equations
- 💾 **Conversation History** - Save and manage multiple conversations
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile
- 🌙 **Dark Mode** - Automatic dark/light theme support
- 🚀 **Fast & Lightweight** - Built with Next.js 14+ and React 19

## 🛠️ Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Markdown:** react-markdown with plugins
- **Code Highlighting:** rehype-highlight
- **Math Rendering:** KaTeX
- **AI Integration:** OpenAI API (optional)

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or navigate to the project directory:
```bash
cd edu-ai
```

2. Install dependencies:
```bash
npm install
```

3. (Optional) Configure OpenAI API:
```bash
cp .env.example .env.local
# Edit .env.local and add your OpenAI API key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📖 Usage

### Without OpenAI API Key

The application works out of the box with built-in educational responses for common topics:
- Quantum mechanics explanations
- Math problem solving
- Programming code examples
- Study techniques and tips

### With OpenAI API Key

For full AI capabilities:
1. Get an API key from [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a `.env.local` file in the project root
3. Add your key: `OPENAI_API_KEY=your_key_here`
4. Restart the development server

## 🎯 What You Can Ask

- **Explain Concepts:** "Explain quantum mechanics in simple terms"
- **Solve Problems:** "Help me solve this equation: 2x + 5 = 15"
- **Write Code:** "Write a Python function to calculate fibonacci numbers"
- **Study Tips:** "What are effective study techniques for memorization?"
- **General Questions:** Ask anything about any subject!

## 📁 Project Structure

```
edu-ai/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts          # Chat API endpoint
│   ├── components/
│   │   ├── ChatMessage.tsx       # Message display component
│   │   ├── ChatInput.tsx         # Input field component
│   │   ├── Sidebar.tsx           # Conversation sidebar
│   │   └── WelcomeScreen.tsx     # Welcome/landing screen
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Main chat page
├── public/                       # Static assets
├── .env.example                  # Environment variables template
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🎨 Features in Detail

### Markdown Support
- Headers, lists, tables
- Bold, italic, strikethrough
- Blockquotes and links
- Code blocks with syntax highlighting

### Code Highlighting
Supports multiple programming languages:
- Python, JavaScript, TypeScript
- Java, C++, C#
- HTML, CSS, SQL
- And many more!

### Math Rendering
Write mathematical equations using LaTeX syntax:
```
Inline: $E = mc^2$
Block: $$\int_{0}^{\infty} e^{-x^2} dx = \frac{\sqrt{\pi}}{2}$$
```

### Conversation Management
- Create multiple conversations
- Switch between conversations
- Delete old conversations
- Automatic conversation titles
- Persistent storage in browser

## 🔧 Configuration

### Tailwind CSS
The project uses Tailwind CSS 4 with custom configuration. Modify `tailwind.config.ts` for customization.

### TypeScript
Strict TypeScript configuration for type safety. See `tsconfig.json` for settings.

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Markdown rendering by [react-markdown](https://github.com/remarkjs/react-markdown)
- Code highlighting by [highlight.js](https://highlightjs.org/)
- Math rendering by [KaTeX](https://katex.org/)
- AI powered by [OpenAI](https://openai.com/) (optional)

## 📧 Support

For questions or issues, please open an issue on the project repository.

---

Made with ❤️ for education and learning
