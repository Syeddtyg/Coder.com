'use client';

interface WelcomeScreenProps {
  onExampleClick: (question: string) => void;
}

export default function WelcomeScreen({ onExampleClick }: WelcomeScreenProps) {
  const examples = [
    {
      title: "Explain a Concept",
      question: "Explain quantum mechanics in simple terms",
      icon: "📚"
    },
    {
      title: "Solve a Problem",
      question: "Help me solve this equation: 2x + 5 = 15",
      icon: "🧮"
    },
    {
      title: "Write Code",
      question: "Write a Python function to calculate fibonacci numbers",
      icon: "💻"
    },
    {
      title: "Study Tips",
      question: "What are effective study techniques for memorization?",
      icon: "✨"
    }
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-3xl w-full">
        <div className="text-center mb-12">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-4xl">
              🎓
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Welcome to EduAI
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Your intelligent learning companion. Ask me anything about your studies!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {examples.map((example, index) => (
            <button
              key={index}
              onClick={() => onExampleClick(example.question)}
              className="group text-left p-6 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 bg-white dark:bg-gray-800 transition-all hover:shadow-lg"
            >
              <div className="flex items-start gap-3">
                <span className="text-3xl">{example.icon}</span>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {example.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {example.question}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-800">
          <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-3">
            💡 What I can help you with:
          </h3>
          <ul className="space-y-2 text-sm text-blue-800 dark:text-blue-400">
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Explain complex concepts in simple terms</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Solve math problems with step-by-step solutions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Help with programming and code debugging</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Provide study strategies and learning tips</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-0.5">•</span>
              <span>Answer questions across various subjects</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
