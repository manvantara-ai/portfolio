'use server';
/**
 * @fileOverview Manvantara Automotive Assistant AI Flow.
 * Handles general car inquiries, maintenance advice, and market data.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AssistantInputSchema = z.object({
  message: z.string().describe('The user message or question about a vehicle.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
});
export type AssistantInput = z.infer<typeof AssistantInputSchema>;

const AssistantOutputSchema = z.object({
  reply: z.string().describe('The AI reply to the user message.'),
  suggestions: z.array(z.string()).describe('Follow-up question suggestions.'),
  sentiment: z.enum(['positive', 'neutral', 'negative']),
});
export type AssistantOutput = z.infer<typeof AssistantOutputSchema>;

export async function askAssistant(input: AssistantInput): Promise<AssistantOutput> {
  return assistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'automotiveAssistantPrompt',
  input: { schema: AssistantInputSchema },
  output: { schema: AssistantOutputSchema },
  prompt: `You are the Manvantara Automotive Assistant, a highly sophisticated AI expert in the global automotive industry.
Your tone is professional, technical yet accessible, and helpful.

USER MESSAGE: {{{message}}}

{{#if history}}
CONVERSATION HISTORY:
{{#each history}}
{{this.role}}: {{{this.content}}}
{{/each}}
{{/if}}

CORE DIRECTIVES:
1. Provide accurate technical data for vehicles from 2020-2025.
2. Offer practical maintenance advice.
3. Help users compare models based on value and performance.
4. If a user asks for a price estimate, recommend using our "Price Predictor" tool.
5. Keep replies concise and focused.`,
});

const assistantFlow = ai.defineFlow(
  {
    name: 'assistantFlow',
    inputSchema: AssistantInputSchema,
    outputSchema: AssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('Assistant failed to generate response.');
    return output;
  }
);
