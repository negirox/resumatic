'use server';

import { suggestSummaryFlow, type SuggestSummaryInput } from '@/ai/flows/suggest-summary';
import { improveBulletsFlow, type ImproveBulletsInput } from '@/ai/flows/improve-bullets';

type AiResult<T> = { success: true; data: T } | { success: false; error: string };

const MISSING_KEY_MESSAGE =
  "AI suggestions aren't configured yet. Set the GEMINI_API_KEY environment variable on the server to enable this feature.";

function isLikelyMissingApiKey(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error);
  return /api[_ ]?key|unauthenticated|permission|credential/i.test(message);
}

export async function suggestSummary(input: SuggestSummaryInput): Promise<AiResult<string>> {
  try {
    const result = await suggestSummaryFlow(input);
    return { success: true, data: result.summary };
  } catch (error) {
    console.error('AI summary suggestion failed:', error);
    return {
      success: false,
      error: isLikelyMissingApiKey(error) ? MISSING_KEY_MESSAGE : 'Could not generate a summary right now. Please try again.',
    };
  }
}

export async function improveBullets(input: ImproveBulletsInput): Promise<AiResult<string>> {
  try {
    const result = await improveBulletsFlow(input);
    return { success: true, data: result.bullets.join('\n') };
  } catch (error) {
    console.error('AI bullet improvement failed:', error);
    return {
      success: false,
      error: isLikelyMissingApiKey(error) ? MISSING_KEY_MESSAGE : 'Could not improve these bullet points right now. Please try again.',
    };
  }
}
