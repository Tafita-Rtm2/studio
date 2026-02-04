// @/app/actions.ts
'use server';

import { askInsight, type AskInsightInput } from '@/ai/flows/ask-insight-basic-questions';
import { z } from 'zod';
import { streamUI } from 'genkit/next/server';

export async function getInsight(input: string) {
  const validatedInput = z.object({ question: z.string() }).safeParse({ question: input });
  
  if (!validatedInput.success) {
    return { answer: 'Invalid input.' };
  }

  return streamUI({
    flow: askInsight,
    input: validatedInput.data,
  });
}
