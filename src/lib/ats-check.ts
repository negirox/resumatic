import type { ResumeData } from './types';

export type CheckStatus = 'pass' | 'warn' | 'fail';

export type AtsCheckResult = {
  id: string;
  label: string;
  status: CheckStatus;
  message: string;
};

export type AtsReport = {
  score: number; // 0-100
  checks: AtsCheckResult[];
};

const STATUS_POINTS: Record<CheckStatus, number> = { pass: 1, warn: 0.5, fail: 0 };

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function hasDigit(text: string): boolean {
  return /\d/.test(text);
}

export function runAtsCheck(data: ResumeData): AtsReport {
  const checks: AtsCheckResult[] = [];

  // 1. Contact info
  const hasEmail = !!data.personalInfo.email?.trim();
  const hasPhone = !!data.personalInfo.phone?.trim();
  checks.push({
    id: 'contact',
    label: 'Contact information',
    status: hasEmail && hasPhone ? 'pass' : hasEmail || hasPhone ? 'warn' : 'fail',
    message:
      hasEmail && hasPhone
        ? 'Email and phone number are both present.'
        : hasEmail || hasPhone
        ? 'Add both an email and a phone number so recruiters can reach you.'
        : 'No email or phone number found — add your contact details.',
  });

  // 2. Placeholder / sample data left in
  const isSamplePlaceholder =
    data.personalInfo.email === 'jane.doe@example.com' || data.personalInfo.name === 'Jane Doe';
  checks.push({
    id: 'placeholder',
    label: 'No leftover sample data',
    status: isSamplePlaceholder ? 'fail' : 'pass',
    message: isSamplePlaceholder
      ? 'This still has the sample "Jane Doe" placeholder data — replace it with your own details.'
      : 'No placeholder sample data detected.',
  });

  // 3. Summary
  const summaryWords = wordCount(data.personalInfo.summary || '');
  checks.push({
    id: 'summary',
    label: 'Professional summary',
    status: summaryWords >= 15 && summaryWords <= 80 ? 'pass' : summaryWords > 0 ? 'warn' : 'fail',
    message:
      summaryWords === 0
        ? 'Add a 2-3 sentence summary at the top of your resume.'
        : summaryWords < 15
        ? 'Your summary is quite short — aim for 2-3 full sentences.'
        : summaryWords > 80
        ? 'Your summary is long — keep it to 2-3 concise sentences.'
        : 'Summary length looks good.',
  });

  // 4. Experience present
  checks.push({
    id: 'experience-present',
    label: 'Work experience',
    status: data.experience.length > 0 ? 'pass' : 'fail',
    message: data.experience.length > 0 ? `${data.experience.length} experience entr${data.experience.length === 1 ? 'y' : 'ies'} listed.` : 'Add at least one work experience entry.',
  });

  // 5. Quantified achievements
  const experienceLines = data.experience.flatMap((exp) => exp.description.split('\n').filter((l) => l.trim()));
  const quantifiedLines = experienceLines.filter(hasDigit);
  checks.push({
    id: 'quantified',
    label: 'Quantified achievements',
    status: experienceLines.length === 0 ? 'fail' : quantifiedLines.length >= 2 ? 'pass' : quantifiedLines.length >= 1 ? 'warn' : 'fail',
    message:
      experienceLines.length === 0
        ? 'No experience bullet points yet.'
        : quantifiedLines.length >= 2
        ? `${quantifiedLines.length} bullet points include numbers/metrics — good.`
        : 'Add numbers where possible (%, $, team size, time saved) to make achievements concrete.',
  });

  // 6. Bullet count per experience
  const thinExperience = data.experience.filter((exp) => exp.description.split('\n').filter((l) => l.trim()).length < 2);
  checks.push({
    id: 'bullet-depth',
    label: 'Detail per role',
    status: data.experience.length === 0 ? 'fail' : thinExperience.length === 0 ? 'pass' : thinExperience.length < data.experience.length ? 'warn' : 'fail',
    message:
      data.experience.length === 0
        ? 'No experience entries to check yet.'
        : thinExperience.length === 0
        ? 'Every role has multiple bullet points.'
        : `${thinExperience.length} of ${data.experience.length} role(s) have fewer than 2 bullet points — add more detail.`,
  });

  // 7. Skills
  checks.push({
    id: 'skills',
    label: 'Skills section',
    status: data.skills.length >= 5 ? 'pass' : data.skills.length > 0 ? 'warn' : 'fail',
    message:
      data.skills.length === 0
        ? 'Add a skills section — ATS systems often keyword-match against it.'
        : data.skills.length < 5
        ? `Only ${data.skills.length} skill(s) listed — list at least 5 relevant skills.`
        : `${data.skills.length} skills listed.`,
  });

  // 8. Education
  checks.push({
    id: 'education',
    label: 'Education',
    status: data.education.length > 0 ? 'pass' : 'warn',
    message: data.education.length > 0 ? 'Education section is filled in.' : 'No education entries — add one if applicable.',
  });

  // 9. Overall length (rough one-to-two-page heuristic)
  const totalWords =
    wordCount(data.personalInfo.summary || '') +
    experienceLines.reduce((sum, line) => sum + wordCount(line), 0) +
    data.projects.reduce((sum, p) => sum + wordCount(p.description || ''), 0);
  checks.push({
    id: 'length',
    label: 'Overall length',
    status: totalWords >= 120 && totalWords <= 700 ? 'pass' : totalWords > 0 ? 'warn' : 'fail',
    message:
      totalWords === 0
        ? 'Almost no content yet — fill in your experience and summary.'
        : totalWords < 120
        ? 'Content is quite thin for a full resume — consider adding more detail.'
        : totalWords > 700
        ? 'Content is dense — consider trimming to keep the resume to 1-2 pages.'
        : 'Content length is in a reasonable range for a 1-2 page resume.',
  });

  const total = checks.reduce((sum, c) => sum + STATUS_POINTS[c.status], 0);
  const score = Math.round((total / checks.length) * 100);

  return { score, checks };
}
