'use server';
/**
 * @fileOverview An AI assistant flow to answer questions about a developer's portfolio, skills, and projects.
 *
 * - aiAssistantInquire - A function that handles inquiries to the AI assistant.
 * - AiAssistantInquireInput - The input type for the aiAssistantInquire function.
 * - AiAssistantInquireOutput - The return type for the aiAssistantInquire function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantInquireInputSchema = z.object({
  question: z.string().describe("The user's question about the developer."),
  context: z.string().describe("Comprehensive text about the developer's portfolio, skills, and projects."),
});
export type AiAssistantInquireInput = z.infer<typeof AiAssistantInquireInputSchema>;

const AiAssistantInquireOutputSchema = z.object({
  answer: z.string().describe("The AI's answer based on the provided context."),
});
export type AiAssistantInquireOutput = z.infer<typeof AiAssistantInquireOutputSchema>;

export async function aiAssistantInquire(input: AiAssistantInquireInput): Promise<AiAssistantInquireOutput> {
  return aiAssistantInquireFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiAssistantInquirePrompt',
  input: {schema: AiAssistantInquireInputSchema},
  output: {schema: AiAssistantInquireOutputSchema},
  prompt: `You are an AI assistant designed to answer questions about a developer's portfolio, skills, and projects.
Your task is to answer the question accurately and concisely, using ONLY the information provided in the context.
If the answer is not explicitly present in the context, state that you cannot answer based on the given information and suggest asking about something else.

Context:
{{{context}}}

Question: {{{question}}}`,
});

const aiAssistantInquireFlow = ai.defineFlow(
  {
    name: 'aiAssistantInquireFlow',
    inputSchema: AiAssistantInquireInputSchema,
    outputSchema: AiAssistantInquireOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
