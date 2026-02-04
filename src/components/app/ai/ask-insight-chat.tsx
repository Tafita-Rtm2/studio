'use client';

import { useState, useTransition, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

const initialMessages: Message[] = [
  {
    id: 1,
    role: 'assistant',
    content: "Bonjour! Comment puis-je vous aider aujourd'hui?",
  },
];

export default function AskInsightChat() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState('');
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: input,
    };
    setMessages(prev => [...prev, userMessage]);

    startTransition(() => {
      // Simulate AI response
      setTimeout(() => {
        const aiResponse: Message = {
            id: Date.now() + 1,
            role: 'assistant',
            content: `Je suis une version de démo. Je ne peux pas encore répondre à la question : "${input}".`,
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    });

    setInput('');
  };

  return (
    <div className="flex flex-col h-[60vh] space-y-4">
       <ScrollArea className="flex-1 pr-4" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map(m => (
            <div
              key={m.id}
              className={`flex gap-2 ${
                m.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-xs rounded-lg p-3 break-words ${
                  m.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted'
                }`}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isPending && (
             <div className="flex justify-start gap-2">
                <div className="max-w-xs rounded-lg p-3 bg-muted">
                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
                        <div className="w-2 h-2 bg-foreground/50 rounded-full animate-pulse"></div>
                    </div>
                </div>
             </div>
          )}
        </div>
      </ScrollArea>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Quel est mon prochain cours?"
          disabled={isPending}
        />
        <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
          <Send className="h-4 w-4" />
        </Button>
      </form>
    </div>
  );
}
