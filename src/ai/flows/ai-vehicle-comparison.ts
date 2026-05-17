'use server';
/**
 * @fileOverview This file implements a Genkit flow for comparing two car models.
 *
 * - aiVehicleComparison - A function that compares two car models based on technical trade-offs and maintenance forecasts.
 * - AiVehicleComparisonInput - The input type for the aiVehicleComparison function.
 * - AiVehicleComparisonOutput - The return type for the aiVehicleComparison function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const AiVehicleComparisonInputSchema = z.object({
  carModel1: z.string().describe('The name of the first car model to compare.'),
  carModel2: z.string().describe('The name of the second car model to compare.'),
});
export type AiVehicleComparisonInput = z.infer<typeof AiVehicleComparisonInputSchema>;

// Output Schema
const AiVehicleComparisonOutputSchema = z.object({
  carModel1: z.string().describe('The name of the first car model being compared.'),
  carModel2: z.string().describe('The name of the second car model being compared.'),
  technicalTradeOffs: z.string().describe('A detailed comparison of technical specifications, performance, features, and key differences between the two car models.'),
  maintenanceForecast: z.string().describe('A detailed forecast and comparison of potential maintenance costs, common issues, and reliability based on historical data for both car models.'),
  recommendation: z.string().describe('An overall recommendation or concluding remarks based on the comparison.'),
});
export type AiVehicleComparisonOutput = z.infer<typeof AiVehicleComparisonOutputSchema>;

// Wrapper function to call the flow
export async function aiVehicleComparison(input: AiVehicleComparisonInput): Promise<AiVehicleComparisonOutput> {
  return aiVehicleComparisonFlow(input);
}

// Define the prompt for the AI model
const aiVehicleComparisonPrompt = ai.definePrompt({
  name: 'aiVehicleComparisonPrompt',
  input: { schema: AiVehicleComparisonInputSchema },
  output: { schema: AiVehicleComparisonOutputSchema },
  prompt: `You are an expert automotive analyst and advisor for the GearScribe platform. Your task is to provide a comprehensive and objective comparison between two car models, focusing on their technical trade-offs and maintenance forecasts. Your analysis should help a car buyer make an informed decision.\n\nAnalyze the following two car models:\nCar Model 1: {{{carModel1}}}\nCar Model 2: {{{carModel2}}}\n\nProvide a detailed analysis structured into the following sections, ensuring the output is clear and directly addresses the user's need for comparison:\n\n1.  **Technical Trade-offs**:\n    Compare their core technical specifications (e.g., engine type, horsepower, torque, fuel efficiency, drivetrain), performance metrics (e.g., acceleration, handling), key features (e.g., infotainment, safety), and driving dynamics.\n    Highlight the distinct advantages and disadvantages of each model relative to the other. Discuss what a buyer gains or loses by choosing one over the other in terms of technical capabilities and driving experience.\n\n2.  **Maintenance Forecast**:\n    Based on general industry knowledge, typical reliability trends for their respective brands, common reported issues, and expected parts availability/cost, provide a forecast for potential maintenance needs and estimated long-term ownership costs for both car models.\n    Compare their anticipated reliability, typical service intervals, and potential major repair costs.\n\n3.  **Recommendation**:\n    Based on the comprehensive comparison above, offer a concise and actionable recommendation or concluding remarks.\n    Summarize which model might be better suited for different buyer priorities (e.g., performance, economy, reliability, luxury) or specific use cases.`,
});

// Define the Genkit flow
const aiVehicleComparisonFlow = ai.defineFlow(
  {
    name: 'aiVehicleComparisonFlow',
    inputSchema: AiVehicleComparisonInputSchema,
    outputSchema: AiVehicleComparisonOutputSchema,
  },
  async (input) => {
    const { output } = await aiVehicleComparisonPrompt(input);
    if (!output) {
      throw new Error('AI failed to generate a comparison for the car models.');
    }
    return output;
  }
);
