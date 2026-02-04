'use server';
/**
 * @fileOverview An AI agent that answers basic questions about courses, assignments, and documents.
 *
 * - askInsight - A function that processes user questions and returns answers.
 * - AskInsightInput - The input type for the askInsight function.
 * - AskInsightOutput - The return type for the askInsight function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskInsightInputSchema = z.object({
  question: z.string().describe('The user question about courses, assignments, or documents.'),
});
export type AskInsightInput = z.infer<typeof AskInsightInputSchema>;

const AskInsightOutputSchema = z.object({
  answer: z.string().describe('The answer to the user question.'),
});
export type AskInsightOutput = z.infer<typeof AskInsightOutputSchema>;

export async function askInsight(input: AskInsightInput): Promise<AskInsightOutput> {
  return askInsightFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askInsightPrompt',
  input: {schema: AskInsightInputSchema},
  output: {schema: AskInsightOutputSchema},
  prompt: `You are a helpful AI assistant designed to answer student questions about their courses, assignments, and documents.

  Respond to the following question:
  {{question}}`,
});

const askInsightFlow = ai.defineFlow(
  {
    name: 'askInsightFlow',
    inputSchema: AskInsightInputSchema,
    outputSchema: AskInsightOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
