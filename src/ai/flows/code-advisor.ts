
'use server';
/**
 * @fileOverview AI flow for explaining code snippets within the tutorial context.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CodeAdvisorInputSchema = z.object({
  code: z.string().describe('The code snippet to explain.'),
  context: z.string().optional().describe('Additional context about the tutorial or problem.'),
  language: z.string().optional().describe('The programming language of the code.'),
});
export type CodeAdvisorInput = z.infer<typeof CodeAdvisorInputSchema>;

const CodeAdvisorOutputSchema = z.object({
  explanation: z.string().describe('A detailed explanation of what the code does.'),
  bestPractices: z.array(z.string()).describe('A list of best practices or optimizations related to this code.'),
  complexity: z.object({
    time: z.string(),
    space: z.string(),
  }),
  improvedVersion: z.string().optional().describe('A refactored or improved version of the code.'),
});
export type CodeAdvisorOutput = z.infer<typeof CodeAdvisorOutputSchema>;

export async function explainCode(input: CodeAdvisorInput): Promise<CodeAdvisorOutput> {
  return codeAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'codeAdvisorPrompt',
  input: { schema: CodeAdvisorInputSchema },
  output: { schema: CodeAdvisorOutputSchema },
  prompt: `You are a senior full-stack engineer and technical mentor. 
Explain the following code snippet for a developer who is watching a video tutorial.

Code:
\`\`\`{{{language}}}
{{{code}}}
\`\`\`

Context: {{{context}}}

Provide a clear, pedagogical explanation. Mention any common pitfalls. 
If the code can be optimized, provide an "improvedVersion".
Also, estimate Time and Space complexity.`,
});

const codeAdvisorFlow = ai.defineFlow(
  {
    name: 'codeAdvisorFlow',
    inputSchema: CodeAdvisorInputSchema,
    outputSchema: CodeAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('AI failed to generate code explanation.');
    return output;
  }
);
