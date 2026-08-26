import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ImproveBulletsInputSchema = z.object({
  position: z.string(),
  company: z.string(),
  description: z.string().describe('The current, possibly rough, newline-separated bullet points.'),
});
export type ImproveBulletsInput = z.infer<typeof ImproveBulletsInputSchema>;

const ImproveBulletsOutputSchema = z.object({
  bullets: z
    .array(z.string())
    .describe('3-5 improved resume bullet points, each starting with a strong past-tense action verb, kept factually consistent with the input.'),
});

export const improveBulletsFlow = ai.defineFlow(
  {
    name: 'improveBulletsFlow',
    inputSchema: ImproveBulletsInputSchema,
    outputSchema: ImproveBulletsOutputSchema,
  },
  async (input) => {
    const { output } = await ai.generate({
      prompt: `Rewrite the following rough notes into 3-5 strong resume bullet points for the role of ${input.position || 'this role'} at ${input.company || 'this company'}.

Rough notes:
${input.description || '(no notes provided — write plausible, generic but role-appropriate bullet points based only on the position and company given)'}

Rules:
- Each bullet starts with a strong past-tense action verb (e.g. "Led", "Built", "Reduced", "Designed").
- Keep every bullet to one line, concise (under ~20 words).
- Preserve any concrete facts, numbers, or tools already mentioned in the notes — do not remove them.
- Do not fabricate specific metrics (percentages, dollar amounts, team sizes) that were not present in the notes; if the notes have no numbers, write strong qualitative bullets instead of making numbers up.
- Return only the bullet point text, without leading dashes or bullet characters.`,
      output: { schema: ImproveBulletsOutputSchema },
    });

    if (!output) {
      throw new Error('AI did not return bullet points.');
    }
    return output;
  }
);
