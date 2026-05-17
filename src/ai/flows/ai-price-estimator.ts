'use server';
/**
 * @fileOverview AI flow for estimating car prices (New/Used) and providing cost breakdowns.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiPriceEstimatorInputSchema = z.object({
  carModel: z.string().describe('The make, model, and year of the vehicle.'),
  city: z.string().optional().describe('The city for on-road price calculation.'),
  condition: z.enum(['new', 'used']).describe('Whether the car is brand new or a used vehicle.'),
});
export type AiPriceEstimatorInput = z.infer<typeof AiPriceEstimatorInputSchema>;

const AiPriceEstimatorOutputSchema = z.object({
  estimatedPrice: z.string().describe('The single best estimated price.'),
  priceRange: z.string().describe('The expected market price range (Min - Max).'),
  costBreakdown: z.array(z.object({
    label: z.string().describe('The cost component (e.g., Ex-showroom, RTO, Insurance).'),
    value: z.string().describe('The estimated cost for this component.'),
  })).describe('A detailed breakdown of the total price.'),
  marketSentiment: z.string().describe('A brief analysis of current market demand and depreciation for this model.'),
});
export type AiPriceEstimatorOutput = z.infer<typeof AiPriceEstimatorOutputSchema>;

export async function aiPriceEstimator(input: AiPriceEstimatorInput): Promise<AiPriceEstimatorOutput> {
  return aiPriceEstimatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiPriceEstimatorPrompt',
  input: { schema: AiPriceEstimatorInputSchema },
  output: { schema: AiPriceEstimatorOutputSchema },
  prompt: `You are a professional automotive valuation expert. 
Provide a realistic price estimation for the following vehicle:
Model: {{{carModel}}}
City: {{{city}}}
Condition: {{{condition}}}

If it's a NEW car, provide an "On-Road Price" breakdown including Ex-showroom, RTO, and Insurance.
If it's a USED car, provide a "Resale Value" estimation based on market trends and expected depreciation.

Ensure values are formatted as currency (e.g., $45,000 or ₹35,00,000).`,
});

const aiPriceEstimatorFlow = ai.defineFlow(
  {
    name: 'aiPriceEstimatorFlow',
    inputSchema: AiPriceEstimatorInputSchema,
    outputSchema: AiPriceEstimatorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('AI failed to estimate price.');
    return output;
  }
);
