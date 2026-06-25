
'use server';
/**
 * @fileOverview AI flow for the DevStream Composer, providing IDE-like code generation, 
 * refactoring, and deep technical explanations.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CodeAdvisorInputSchema = z.object({
  code: z.string().describe('The current code in the editor.'),
  instruction: z.string().describe('The user instruction for the AI (e.g., "Refactor this to use hooks").'),
  context: z.string().optional().describe('Context from the video tutorial or project state.'),
  language: z.string().optional().default('typescript'),
});
export type CodeAdvisorInput = z.infer<typeof CodeAdvisorInputSchema>;

const CodeAdvisorOutputSchema = z.object({
  explanation: z.string().describe('A brief explanation of the changes or the code.'),
  suggestedCode: z.string().describe('The full updated code block.'),
  diffSummary: z.string().describe('A short summary of what was changed.'),
  analysis: z.object({
    performance: z.string(),
    security: z.string(),
    complexity: z.string(),
  }),
});
export type CodeAdvisorOutput = z.infer<typeof CodeAdvisorOutputSchema>;

export async function processComposerCommand(input: CodeAdvisorInput): Promise<CodeAdvisorOutput> {
  return composerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'composerPrompt',
  input: { schema: CodeAdvisorInputSchema },
  output: { schema: CodeAdvisorOutputSchema },
  prompt: `You are the DevStream AI Composer, an expert pair programmer similar to Cursor's AI.
Your goal is to help the user master full-stack development by providing perfect code and expert-level analysis.

User Instruction: {{{instruction}}}
Current Code:
\`\`\`{{{language}}}
{{{code}}}
\`\`\`

Additional Context: {{{context}}}

Requirements:
1. Provide the complete, functional updated code in 'suggestedCode'.
2. Explain 'why' you made the changes in 'explanation'.
3. Analyze the 'performance', 'security', and 'complexity' of the result.
4. Ensure the code follows modern best practices (Next.js 15, Tailwind, etc.).`,
});

const composerFlow = ai.defineFlow(
  {
    name: 'composerFlow',
    inputSchema: CodeAdvisorInputSchema,
    outputSchema: CodeAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('AI Composer failed to process the request.');
    return output;
  }
);
