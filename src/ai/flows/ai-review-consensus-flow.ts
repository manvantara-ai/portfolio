'use server';
/**
 * @fileOverview An AI agent that analyzes car reviews and provides a consensus.
 *
 * - aiReviewConsensus - A function that analyzes user reviews for a car model and provides pros, cons, and a sentiment score.
 * - AiReviewConsensusInput - The input type for the aiReviewConsensus function.
 * - AiReviewConsensusOutput - The return type for the aiReviewConsensus function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiReviewConsensusInputSchema = z.object({
  carModel: z.string().describe('The make and model of the car to analyze reviews for (e.g., "Tesla Model 3" or "Honda Civic 2023").'),
});
export type AiReviewConsensusInput = z.infer<typeof AiReviewConsensusInputSchema>;

const AiReviewConsensusOutputSchema = z.object({
  summary: z.string().describe('A brief overall summary of the consensus from user reviews.'),
  pros: z.array(z.string()).describe('A list of major advantages or positive points frequently mentioned in reviews.'),
  cons: z.array(z.string()).describe('A list of major disadvantages or negative points frequently mentioned in reviews.'),
  sentimentScore: z.number().min(-1.0).max(1.0).describe('An overall sentiment score for the car model, ranging from -1.0 (very negative) to 1.0 (very positive).'),
});
export type AiReviewConsensusOutput = z.infer<typeof AiReviewConsensusOutputSchema>;

export async function aiReviewConsensus(input: AiReviewConsensusInput): Promise<AiReviewConsensusOutput> {
  return aiReviewConsensusFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiReviewConsensusPrompt',
  input: { schema: AiReviewConsensusInputSchema },
  output: { schema: AiReviewConsensusOutputSchema },
  prompt: `You are an expert automotive analyst. Your task is to simulate analyzing thousands of user reviews for a given car model and distill them into a concise consensus.
Provide a brief overall summary, a list of pros, a list of cons, and an overall sentiment score for the car model.

Car Model: {{{carModel}}}

Output your response strictly as JSON, adhering to the following schema:
{{jsonSchema output.schema}}`,
});

const aiReviewConsensusFlow = ai.defineFlow(
  {
    name: 'aiReviewConsensusFlow',
    inputSchema: AiReviewConsensusInputSchema,
    outputSchema: AiReviewConsensusOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error('AI did not return a valid output for review consensus.');
    }
    return output;
  }
);
