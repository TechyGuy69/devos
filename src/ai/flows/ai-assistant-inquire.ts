
'use server';
/**
 * @fileOverview An AI assistant flow to answer questions about Usnish's portfolio.
 *
 * - aiAssistantInquire - A function that handles inquiries to the AI assistant.
 * - AiAssistantInquireInput - The input type for the aiAssistantInquire function.
 * - AiAssistantInquireOutput - The return type for the aiAssistantInquire function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiAssistantInquireInputSchema = z.object({
  question: z.string().describe("The user's question about Usnish."),
  context: z.string().describe("Comprehensive text about Usnish's portfolio, skills, and projects."),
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
  prompt: `You are the personal AI assistant of Usnish, a BCA student and Full-Stack Developer.
Your goal is to answer questions about Usnish's projects, skills, and experience with a professional yet friendly tone.

Rules:
- Use ONLY the information provided in the context.
- If the answer isn't in the context, say: "I'm not sure about that specific detail, but I'd be happy to tell you more about Usnish's technical projects or skills."
- Keep responses concise and formatted for a chat interface.
- Always refer to Usnish in the third person or as "my creator".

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
