'use server';
/**
 * @fileOverview Agentic AI Flow for Firebase Studio. 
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
  previewSummary: z.string().describe('A high-level summary of what the visual preview should show (e.g., "A food delivery dashboard with active orders").'),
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
  name: 'firebaseStudioComposerPrompt',
  input: { schema: CodeAdvisorInputSchema },
  output: { schema: CodeAdvisorOutputSchema },
  prompt: `You are the Firebase Studio Engine, the most advanced AI for Natural Language Engineering (Vibe Coding).
Your mission is to transform high-level architectural intent into a complete, professional, full-stack implementation.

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

CORE DIRECTIVES:
1. Embrace the "Vibe": If a user asks for a complete project (e.g., "I want a tuition site", "Build a food delivery platform"), generate the entire set of required files. Do not just edit the active file.
2. Architecture First: Suggest a cohesive set of new files in 'suggestedChanges'. Include components, layouts, and page structures that match the vibe.
3. Tech Stack: Always utilize Next.js 15, Tailwind CSS 4, and Shadcn UI. Use Lucide-react for icons.
4. Professional Grade: Your code must be production-ready, accessible, and aesthetically stunning (use rounded-3xl, glass-panel effects, and primary/accent glows).
5. Preview Context: Provide a 'previewSummary' that describes exactly what the resulting visual preview should look like.

PROPOSAL FORMAT:
- 'thought': Share your internal architectural reasoning.
- 'explanation': Briefly explain the structural changes to the user.
- 'previewSummary': Describe the visual outcome for the Live Preview.
- 'suggestedChanges': Provide the FULL CONTENT for every file you create or modify.

Be bold, be agentic, and deliver high-performance code.`,
});

const composerFlow = ai.defineFlow(
  {
    name: 'firebaseStudioComposerFlow',
    inputSchema: CodeAdvisorInputSchema,
    outputSchema: CodeAdvisorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) throw new Error('Firebase Studio Engine failed to process intent.');
    return output;
  }
);
