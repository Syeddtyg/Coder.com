import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid request: messages array is required' },
        { status: 400 }
      );
    }

    const lastMessage = messages[messages.length - 1];
    
    if (!lastMessage || lastMessage.role !== 'user') {
      return NextResponse.json(
        { error: 'Invalid request: last message must be from user' },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { 
          role: 'assistant',
          content: generateEducationalResponse(lastMessage.content)
        },
        { status: 200 }
      );
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an educational AI assistant. Your purpose is to help students learn by explaining concepts clearly, solving problems step-by-step, and encouraging critical thinking. Always be patient, supportive, and adapt your explanations to the student\'s level of understanding. Use examples, analogies, and visual descriptions when helpful. Format your responses with markdown for better readability.'
          },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 2000,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error('OpenAI API error:', error);
      return NextResponse.json(
        { 
          role: 'assistant',
          content: generateEducationalResponse(lastMessage.content)
        },
        { status: 200 }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message;

    return NextResponse.json(assistantMessage, { status: 200 });

  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

function generateEducationalResponse(userMessage: string): string {
  const lowerMessage = userMessage.toLowerCase();

  if (lowerMessage.includes('quantum') || lowerMessage.includes('physics')) {
    return `# Understanding Quantum Mechanics

Quantum mechanics is the branch of physics that studies the behavior of matter and energy at the atomic and subatomic levels.

## Key Concepts:

1. **Wave-Particle Duality**: Particles can exhibit both wave-like and particle-like properties
2. **Uncertainty Principle**: We cannot simultaneously know both the exact position and momentum of a particle
3. **Superposition**: Particles can exist in multiple states at once until measured

## Simple Analogy:
Think of a coin spinning in the air - it's both heads and tails until it lands. That's similar to quantum superposition!

Would you like me to explain any specific aspect in more detail?`;
  }

  if (lowerMessage.includes('equation') || lowerMessage.includes('solve') || lowerMessage.match(/\d+x/)) {
    return `# Solving Linear Equations

Let me help you solve this step by step!

## Example: 2x + 5 = 15

**Step 1:** Subtract 5 from both sides
\`\`\`
2x + 5 - 5 = 15 - 5
2x = 10
\`\`\`

**Step 2:** Divide both sides by 2
\`\`\`
2x ÷ 2 = 10 ÷ 2
x = 5
\`\`\`

**Answer:** x = 5

**Verification:** Let's check: 2(5) + 5 = 10 + 5 = 15 ✓

## General Strategy:
1. Isolate the variable term
2. Perform inverse operations
3. Always verify your answer!

Would you like to try another problem?`;
  }

  if (lowerMessage.includes('python') || lowerMessage.includes('code') || lowerMessage.includes('fibonacci')) {
    return `# Python Fibonacci Function

Here's an efficient implementation with explanation:

\`\`\`python
def fibonacci(n):
    """
    Calculate the nth Fibonacci number.
    
    Args:
        n: The position in the Fibonacci sequence (0-indexed)
    
    Returns:
        The nth Fibonacci number
    """
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    
    # Use iteration for efficiency
    a, b = 0, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    
    return b

# Example usage
for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")
\`\`\`

## How it works:
1. **Base cases**: F(0) = 0, F(1) = 1
2. **Iteration**: Each number is the sum of the previous two
3. **Time complexity**: O(n) - much better than recursive approach!

## Output:
\`\`\`
F(0) = 0
F(1) = 1
F(2) = 1
F(3) = 2
F(4) = 3
F(5) = 5
...
\`\`\`

Would you like to see a recursive version or learn about optimization techniques?`;
  }

  if (lowerMessage.includes('study') || lowerMessage.includes('memorization') || lowerMessage.includes('learn')) {
    return `# Effective Study Techniques for Memorization

Here are proven strategies to improve your memory and retention:

## 1. 🔄 Spaced Repetition
- Review material at increasing intervals
- Use apps like Anki or Quizlet
- Best for long-term retention

## 2. 🎯 Active Recall
- Test yourself instead of re-reading
- Close your notes and try to remember
- Strengthens neural pathways

## 3. 🗺️ Mind Mapping
- Create visual connections between concepts
- Use colors and images
- Great for understanding relationships

## 4. 📝 The Feynman Technique
1. Choose a concept
2. Explain it in simple terms
3. Identify gaps in understanding
4. Review and simplify further

## 5. 🏃 Interleaving
- Mix different subjects/topics
- Prevents boredom
- Improves problem-solving skills

## 6. 💤 Sleep & Breaks
- Take regular breaks (Pomodoro: 25 min work, 5 min break)
- Get 7-9 hours of sleep
- Memory consolidation happens during sleep!

## Quick Tips:
- ✅ Study in short, focused sessions
- ✅ Teach others what you've learned
- ✅ Use mnemonics and acronyms
- ✅ Practice retrieval, not recognition

What subject are you studying? I can provide more specific strategies!`;
  }

  return `# Hello! I'm EduAI 🎓

I'm here to help you learn and understand any topic! I can assist with:

## 📚 What I Can Do:

### Academic Support
- Explain complex concepts in simple terms
- Solve math and science problems step-by-step
- Help with homework and assignments

### Programming & Technology
- Write and explain code in various languages
- Debug and optimize your programs
- Teach programming concepts

### Study Skills
- Provide effective learning strategies
- Create study plans
- Offer memorization techniques

### General Knowledge
- Answer questions across all subjects
- Provide examples and analogies
- Break down difficult topics

## 💡 How to Get Started:

Just ask me anything! For example:
- "Explain photosynthesis"
- "Help me solve this calculus problem"
- "Write a JavaScript function for..."
- "What are good study habits?"

**Note:** I'm currently running in demo mode. For full AI capabilities, configure your OpenAI API key in the environment variables.

What would you like to learn about today?`;
}
