import { ai } from '@/ai/genkit';
import { z } from 'zod';

const SuggestSummaryInputSchema = z.object({
  name: z.string(),
  experience: z.array(z.object({ position: z.string(), company: z.string() })),
  skills: z.array(z.string()),
});
export type SuggestSummaryInput = z.infer<typeof SuggestSummaryInputSchema>;

const SuggestSummaryOutputSchema = z.object({
  summary: z
    .string()
    .describe('A concise, professional 2-3 sentence resume summary written in first person implied (no "I"), ready to paste directly into a resume.'),
});

export const suggestSummaryFlow = ai.defineFlow(
  {
    name: 'suggestSummaryFlow',
    inputSchema: SuggestSummaryInputSchema,
    outputSchema: SuggestSummaryOutputSchema,
  },
  async (input) => {
    const roles = input.experience.map((e) => `${e.position} at ${e.company}`).join('; ');
    const skills = input.skills.filter(Boolean).join(', ');

    const { output } = await ai.generate({
      prompt: `Write a concise, professional resume summary (2-3 sentences, no more than 60 words) for a candidate named ${input.name}.
Their work history includes: ${roles || 'no listed experience yet'}.
Their skills include: ${skills || 'no listed skills yet'}.

Rules:
- Write in a confident, third-person-implied resume voice (do not start with "I" or use first-person pronouns).
- Do not invent specific employers, metrics, or years of experience that weren't given.
- Do not use generic filler like "hard-working team player" or "results-driven professional" without substance.
- Return only the summary text, ready to paste directly into a resume.`,
      output: { schema: SuggestSummaryOutputSchema },
    });

    if (!output) {
      throw new Error('AI did not return a summary.');
    }
    return output;
  }
);
