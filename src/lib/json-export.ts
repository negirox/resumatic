import type { ResumeState } from './types';

/** Triggers a browser download of the given resume state as a formatted .json file. */
export function downloadResumeJson(state: ResumeState, fileName: string) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName.endsWith('.json') ? fileName : `${fileName}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/** Parses a File as a ResumeState, doing a light structural sanity check. Throws on invalid input. */
export async function parseResumeJsonFile(file: File): Promise<ResumeState> {
  const text = await file.text();
  let parsed: any;
  try {
    parsed = JSON.parse(text);
  } catch {
    throw new Error('That file is not valid JSON.');
  }

  if (!parsed || typeof parsed !== 'object' || !parsed.resumeData || typeof parsed.resumeData !== 'object') {
    throw new Error('That file does not look like a Resumatic resume export.');
  }
  if (!parsed.resumeData.personalInfo) {
    throw new Error('That file is missing expected resume fields.');
  }

  if (!parsed.resumeData.customSections) {
    parsed.resumeData.customSections = [];
  }
  if (!parsed.resumeData.styles) {
    throw new Error('That file is missing expected resume fields.');
  }
  if (!parsed.template) {
    parsed.template = 'modern';
  }

  return parsed as ResumeState;
}
