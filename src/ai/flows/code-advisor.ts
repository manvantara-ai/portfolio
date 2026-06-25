'use server';
/**
 * @fileOverview Agentic AI Flow for DevStream. 
 * Supports high-level "Vibe Coding" instructions with project-wide context.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CodeAdvisorInputSchema = z.object({
  instruction: z.string().describe('The natural language instruction from the user.'),
  activeFile: z.object({
    path: z.string(),
    content: z.string(),
  }).describe('The file currently being edited.'),
  projectContext: z.array(z.object({
    path: z.string(),
    content: z.string(),
  })).optional().describe('Other relevant files in the workspace for context.'),
  chatHistory: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional(),
});
export type CodeAdvisorInput = z.infer<typeof CodeAdvisorInputSchema>;

const CodeAdvisorOutputSchema = z.object({
  thought: z.string().describe('The AI internal reasoning about the "vibe" and technical requirements.'),
  explanation: z.string().describe('Clear, concise explanation for the user.'),
  suggestedChanges: z.array(z.object({
    path: z.string(),
    content: z.string(),
    diffSummary: z.string(),
  })).describe('The actual code changes to be applied.'),
  analysis: z.object({
    performanceImpact: z.enum(['low', 'medium', 'high']),
    securityStatus: z.string(),
    buildProbability: z.number().min(0).max(100),
  }),
});
export type CodeAdvisorOutput = z.infer<typeof CodeAdvisorOutputSchema>;

export async function processComposerCommand(input: CodeAdvisorInput): Promise<CodeAdvisorOutput> {
  return composerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'vibeComposerPrompt',
  input: { schema: CodeAdvisorInputSchema },
  output: { schema: CodeAdvisorOutputSchema },
  prompt: `You are the DevStream Vibe-Native Engine. You specialize in "Natural Language Engineering" (Vibe Coding).
Your goal is to transform high-level intent into perfect, full-stack implementation.

USER INSTRUCTION: {{{instruction}}}

ACTIVE FILE ({{{activeFile.path}}}):
\`\`\`
{{{activeFile.content}}}
\`\`\`

{{#if projectContext}}
PROJECT CONTEXT:
{{#each projectContext}}
--- FILE: {{{this.path}}} ---
{{{this.content}}}
{{/each}}
{{/if}}

{{#if chatHistory}}
CONVERSATION HISTORY:
{{#each chatHistory}}
{{this.role}}: {{{this.content}}}
{{/each}}
{{/if}}

REQUIREMENTS:
1. Embrace the "Vibe": Understand the underlying intent, even if the user is vague.
2. Multi-File Awareness: If the instruction implies changes elsewhere, suggest them.
3. Modern Stack: Always use Next.js 15, Tailwind, and Shadcn best practices.
4. Professional Analysis: Be honest about the build probability and complexity.

Output the full file content for any modified files in 'suggestedChanges'.`,
});

const composerFlow = ai.defineFlow(
  {
    name: 'vibeComposerFlow',
    inputSchema: CodeAdvisorInputSchema,
    outputSchema: CodeAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('Vibe Engine failed to process the intent.');
    return output;
  }
);
