'use server';
/**
 * @fileOverview AI flow for generating trending automotive news and industry updates.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiAutoNewsOutputSchema = z.object({
  articles: z.array(z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(['Launch', 'Tech', 'EV', 'Market', 'Regulation']),
    timestamp: z.string(),
  })),
});
export type AiAutoNewsOutput = z.infer<typeof AiAutoNewsOutputSchema>;

export async function getAutoNews(): Promise<AiAutoNewsOutput> {
  return autoNewsFlow();
}

const prompt = ai.definePrompt({
  name: 'autoNewsPrompt',
  output: { schema: AiAutoNewsOutputSchema },
  prompt: `Generate a list of 5 trending, high-impact automotive news articles as of late 2024 and 2025. 
Focus on global and regional car launches, EV technology breakthroughs, and major industry shifts.
Each article should have a compelling title and a 2-sentence summary.`,
});

const autoNewsFlow = ai.defineFlow(
  {
    name: 'autoNewsFlow',
    outputSchema: AiAutoNewsOutputSchema,
  },
  async () => {
    const { output } = await prompt();
    if (!output) throw new Error('AI failed to fetch news.');
    return output;
  }
);
