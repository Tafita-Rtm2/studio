'use client';

import { useState, useTransition } from 'react';
import { useUIState } from '@genkit-ai/next/client';
import type { AskInsightOutput } from '@/ai/flows/ask-insight-basic-questions';
import { getInsight } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { User, Sparkles } from 'lucide-react';

export function AskInsightChat() {
  const [question, setQuestion] = useState('');
  const [conversation, setConversation] = useUIState<typeof getInsight>();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || isPending) return;

    const userQuestion = question;
    setQuestion('');

    startTransition(() => {
      setConversation(currentConversation => [
        ...currentConversation,
        { role: 'user', content: userQuestion },
      ]);
      getInsight(userQuestion);
    });
  };

  const status = isPending ? 'running' : 'idle';

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 pr-4 -mr-4">
        <div className="space-y-4">
          {conversation.map((entry, index) => (
            <div key={index} className={`flex items-start gap-3 ${entry.role === 'user' ? 'justify-end' : ''}`}>
              {entry.role === 'model' && (
                <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                  <AvatarFallback><Sparkles size={16} /></AvatarFallback>
                </Avatar>
              )}
              <div className={`rounded-lg p-3 max-w-xs md:max-w-sm ${
                entry.role === 'user'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted'
              }`}>
                {typeof entry.content === 'string'
                  ? entry.content
                  : (entry.content as AskInsightOutput)?.answer}
              </div>
              {entry.role === 'user' && (
                 <Avatar className="w-8 h-8">
                  <AvatarFallback><User size={16}/></AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {status === 'running' && (
            <div className="flex items-start gap-3">
              <Avatar className="w-8 h-8 bg-primary text-primary-foreground">
                <AvatarFallback><Sparkles size={16} /></AvatarFallback>
              </Avatar>
              <div className="rounded-lg p-3 bg-muted">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse"></div>
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse delay-150"></div>
                  <div className="w-2 h-2 rounded-full bg-foreground/50 animate-pulse delay-300"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      <form onSubmit={handleSubmit} className="mt-4 flex gap-2">
        <Input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask a question..."
          disabled={status === 'running'}
        />
        <Button type="submit" disabled={!question.trim() || status === 'running'}>
          Send
        </Button>
      </form>
    </div>
  );
}
