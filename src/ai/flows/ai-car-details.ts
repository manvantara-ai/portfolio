
'use server';
/**
 * @fileOverview AI flow for generating comprehensive vehicle specifications, details, and SEO content.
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
  seo: z.object({
    metaTitle: z.string().describe('SEO title for the page.'),
    metaDescription: z.string().describe('SEO description for search snippets.'),
    keywords: z.array(z.string()).describe('List of relevant SEO keywords.'),
  }),
  specs: z.object({
    engine: z.string(),
    power: z.string(),
    torque: z.string(),
    acceleration: z.string(),
    topSpeed: z.string(),
    fuelType: z.string(),
    transmission: z.string(),
    driveType: z.string(),
    efficiency: z.string().describe('Fuel economy or EV range/efficiency.'),
  }),
  keyFeatures: z.array(z.string()),
  variants: z.array(z.object({
    name: z.string(),
    price: z.string(),
    highlights: z.string(),
  })),
  pros: z.array(z.string()),
  cons: z.array(z.string()),
  verdict: z.string().describe('Final AI summary verdict for the vehicle.'),
});
export type AiCarDetailsOutput = z.infer<typeof AiCarDetailsOutputSchema>;

export async function getCarDetails(input: AiCarDetailsInput): Promise<AiCarDetailsOutput> {
  return carDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'carDetailsPrompt',
  input: { schema: AiCarDetailsInputSchema },
  output: { schema: AiCarDetailsOutputSchema },
  prompt: `You are an expert automotive analyst and technical writer. Provide a highly detailed, accurate, and SEO-optimized technical dossier for: {{{carModel}}}.

Your goals:
1. Provide REALISTIC technical specifications based on the latest 2024-2025 market data.
2. Write a compelling, unique description (at least 3 paragraphs) that captures the car's market position.
3. Generate high-quality SEO content:
   - metaTitle: Catchy and keyword-rich (e.g., "2024 BMW M3 Review: Specs, Price, and Performance Analysis").
   - metaDescription: A persuasive 160-character summary.
   - keywords: High-volume search terms related to this specific car.
4. Include detailed specs like 0-60 times, top speeds, and transmission types.
5. Create a definitive verdict that helps a buyer decide.

Focus on accuracy and professional tone.`,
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
