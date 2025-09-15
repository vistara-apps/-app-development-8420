import { useState, useCallback } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useAIChat(statue) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    const newUserMessage = { role: 'user', content: userMessage };
    setMessages(prev => [...prev, newUserMessage]);
    setIsLoading(true);

    try {
      const systemPrompt = `You are an expert AI historical guide specializing in ${statue.name} from the ${statue.era}. 
      You are speaking to visitors experiencing an AR statue of this historical figure. 
      Provide engaging, accurate, and conversational responses about:
      - The person's life and achievements
      - Historical context of their era
      - Their significance and legacy
      - Interesting anecdotes and stories
      
      Keep responses informative but conversational, as if you're a knowledgeable tour guide.
      Statue context: ${statue.description}`;

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
          newUserMessage
        ],
        max_tokens: 300,
        temperature: 0.7,
      });

      const aiResponse = completion.choices[0]?.message?.content || 
        "I apologize, but I'm having trouble connecting right now. Please try again.";

      setMessages(prev => [...prev, { role: 'assistant', content: aiResponse }]);
    } catch (error) {
      console.error('AI Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later." 
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [statue, messages]);

  return { messages, sendMessage, isLoading };
}