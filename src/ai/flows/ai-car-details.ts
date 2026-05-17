'use server';
/**
 * @fileOverview AI flow for generating comprehensive vehicle specifications and details.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AiCarDetailsInputSchema = z.object({
  carModel: z.string().describe('The make and model of the car (e.g., "2024 BMW M3").'),
});
export type AiCarDetailsInput = z.infer<typeof AiCarDetailsInputSchema>;

const AiCarDetailsOutputSchema = z.object({
  modelName: z.string(),
  tagline: z.string(),
  description: z.string(),
  specs: z.object({
    engine: z.string(),
    power: z.string(),
    torque: z.string(),
    acceleration: z.string(),
    topSpeed: z.string(),
    fuelType: z.string(),
    transmission: z.string(),
    driveType: z.string(),
  }),
  keyFeatures: z.array(z.string()),
  variants: z.array(z.object({
    name: z.string(),
    price: z.string(),
    highlights: z.string(),
  })),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
});
export type AiCarDetailsOutput = z.infer<typeof AiCarDetailsOutputSchema>;

export async function getCarDetails(input: AiCarDetailsInput): Promise<AiCarDetailsOutput> {
  return carDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'carDetailsPrompt',
  input: { schema: AiCarDetailsInputSchema },
  output: { schema: AiCarDetailsOutputSchema },
  prompt: `You are an automotive encyclopedia. Provide detailed technical specifications and market information for the vehicle: {{{carModel}}}.
Focus on being factual and precise. If it is a new model, include the latest stats. If it is an EV, adapt the engine/fuel specs accordingly (e.g., Battery Capacity, Range).
Include a list of key variants and their estimated prices.`,
});

const carDetailsFlow = ai.defineFlow(
  {
    name: 'carDetailsFlow',
    inputSchema: AiCarDetailsInputSchema,
    outputSchema: AiCarDetailsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('AI failed to retrieve car details.');
    return output;
  }
);
