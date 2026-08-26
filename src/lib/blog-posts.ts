export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string; // ISO date
  readingTime: string;
  sections: { heading?: string; paragraphs?: string[]; list?: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'ats-friendly-resume-guide',
    title: 'How to Write an ATS-Friendly Resume in 2026',
    description:
      'A practical guide to formatting, structuring, and wording your resume so applicant tracking systems parse it correctly — and hiring managers actually see it.',
    publishedAt: '2026-08-10',
    readingTime: '6 min read',
    sections: [
      {
        paragraphs: [
          'Most mid-size and large companies now use an Applicant Tracking System (ATS) to collect and filter resumes before a human ever opens them. An ATS scans your resume, extracts fields like your name, job titles, dates, and skills, and often ranks or filters candidates based on keyword matches to the job description. A great resume that an ATS cannot parse correctly may never reach a recruiter, no matter how strong your experience is.',
          "The good news is that ATS-friendly formatting isn't about tricking software — it overlaps almost entirely with what makes a resume easy for a human to skim quickly. Here's how to get both right.",
        ],
      },
      {
        heading: '1. Use a standard, single-column layout',
        paragraphs: [
          'Multi-column layouts, text boxes, and tables can confuse older ATS parsers, causing sections to be read out of order or skipped entirely. Stick to a single, top-to-bottom column with clear section headings like "Experience," "Education," and "Skills." Resumatic\'s Clean and Professional templates are built with this structure by default.',
        ],
      },
      {
        heading: '2. Use standard section headings',
        paragraphs: [
          'ATS software looks for common headings to categorize your content. Use conventional labels — "Work Experience" rather than "Where I\'ve Made an Impact," "Education" rather than "Learning Journey." Creative headings might look nice to a human but can cause a parser to miss the section entirely.',
        ],
      },
      {
        heading: '3. Mirror keywords from the job description',
        paragraphs: [
          'Read the job posting closely and note the specific skills, tools, and qualifications it repeats. If the posting says "Google Analytics" and your resume says "web analytics tools," a keyword-matching ATS may not count it. Naturally weave the exact terms — tool names, certifications, methodologies — into your experience bullets and skills section, without keyword-stuffing sentences that no longer read naturally.',
        ],
      },
      {
        heading: '4. Avoid images, icons, and headers/footers for key content',
        paragraphs: [
          'Contact details placed inside a page header/footer, or skill levels shown as graphics/star ratings, are frequently invisible to an ATS. Keep your name, phone number, email, and location as plain text in the main body of the document, and describe skill proficiency in words if needed.',
        ],
      },
      {
        heading: '5. Use standard fonts and simple bullet points',
        paragraphs: [
          'Stick to widely supported fonts (Inter, Arial, Calibri, Georgia) and standard round or square bullet characters. Decorative fonts and custom bullet glyphs can render as garbled characters when a resume is converted to plain text by parsing software.',
        ],
      },
      {
        heading: '6. Save and submit in the right format',
        list: [
          'PDF is the safest default for most modern ATS platforms and preserves your formatting exactly.',
          'DOCX is a good alternative when a job posting explicitly requests a Word document.',
          'Avoid submitting a JPG/PNG image or a Google Docs share link when a file upload is expected — many systems cannot extract text from either.',
        ],
      },
      {
        heading: 'Put it into practice',
        paragraphs: [
          'You can apply every one of these principles directly in Resumatic: pick a single-column template, fill in the standard sections, tailor your bullet points to the role, and export a clean PDF or DOCX in a couple of minutes.',
        ],
      },
    ],
  },
  {
    slug: 'resume-mistakes-to-avoid',
    title: '10 Common Resume Mistakes That Cost You Interviews',
    description:
      'The recurring formatting, wording, and content mistakes that get resumes rejected — and simple fixes for each one.',
    publishedAt: '2026-08-14',
    readingTime: '5 min read',
    sections: [
      {
        paragraphs: [
          'Recruiters often spend only a few seconds on an initial resume scan. Small, avoidable mistakes can be the difference between an interview invite and silence. Here are the ten most common issues we see, and how to fix each one.',
        ],
      },
      {
        heading: '1. A generic, one-size-fits-all resume',
        paragraphs: [
          'Sending the identical resume to every job signals low effort and often misses the specific keywords a role needs. Adjust your summary and top bullet points for each application to reflect the language of that job posting.',
        ],
      },
      {
        heading: '2. Listing duties instead of achievements',
        paragraphs: [
          '"Responsible for managing a team" tells a reviewer what your job was, not how well you did it. Rewrite duty-based bullets as outcomes: "Led a 6-person team to cut support response time by 35% in 6 months."',
        ],
      },
      {
        heading: '3. No quantified results',
        paragraphs: [
          'Numbers make claims verifiable and memorable. Where possible, quantify scope (team size, budget), scale (users, transactions), or impact (percentage improvement, revenue, time saved).',
        ],
      },
      {
        heading: '4. Typos and inconsistent formatting',
        list: [
          'Inconsistent date formats (e.g. "Jan 2023" next to "2023-05")',
          'Mismatched bullet styles or font sizes between sections',
          'Spelling and grammar errors, especially in the summary at the top',
        ],
        paragraphs: [
          'These are the fastest way to lose credibility. Read your resume backward, section by section, or ask someone else to proofread — it catches errors your brain auto-corrects when reading normally.',
        ],
      },
      {
        heading: '5. Burying key information',
        paragraphs: [
          'Your name, most recent role, and strongest qualification should be visible without scrolling. Do not open with a long, generic objective paragraph that says nothing specific about you.',
        ],
      },
      {
        heading: '6. An unclear or outdated objective statement',
        paragraphs: [
          '"Seeking a challenging position to utilize my skills" adds no information. Replace it with a two- or three-line summary that states your role, years of experience, and one or two standout strengths relevant to the job.',
        ],
      },
      {
        heading: '7. Including irrelevant personal information',
        paragraphs: [
          'Photos, age, marital status, or a full home address are unnecessary in most regions and can introduce unconscious bias risk during screening. Stick to name, phone, email, city/region, and relevant professional links.',
        ],
      },
      {
        heading: '8. A resume that runs too long — or is padded to look longer',
        paragraphs: [
          'For most early- and mid-career candidates, one page is enough; two pages is a reasonable ceiling for 10+ years of relevant experience. Cut roles and details that no longer support your current target, rather than padding with filler bullets.',
        ],
      },
      {
        heading: '9. Ignoring the skills section',
        paragraphs: [
          'A skills section that lists only vague soft skills ("team player," "hard worker") wastes valuable space. List concrete tools, technologies, languages, and certifications instead — this section is also heavily weighted by ATS keyword matching.',
        ],
      },
      {
        heading: '10. Exporting a broken or hard-to-open file',
        paragraphs: [
          'Always open your exported PDF or DOCX file yourself before submitting, on a different device if possible, to confirm formatting, fonts, and links survived the export correctly.',
        ],
      },
      {
        heading: 'Fix these once, reuse the fix everywhere',
        paragraphs: [
          'Building your resume in a structured tool like Resumatic avoids most of these mistakes automatically — consistent formatting and standard sections are built into every template, so you can focus on the content that matters.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-choose-resume-template',
    title: 'How to Choose the Right Resume Template for Your Industry',
    description:
      'A breakdown of which resume template style fits which industry, career stage, and company culture — with guidance for choosing between Resumatic\'s eight templates.',
    publishedAt: '2026-08-18',
    readingTime: '7 min read',
    sections: [
      {
        paragraphs: [
          'Template choice is a smaller decision than your content, but it still matters: the right layout supports how a recruiter in your field expects to read a resume, while the wrong one can create friction before they even reach your experience. Here\'s how to match a template style to your situation.',
        ],
      },
      {
        heading: 'Modern — for tech, startups, and digital roles',
        paragraphs: [
          'A Modern template typically uses clean sans-serif type, clear section dividers, and a touch of color for headings. It signals current, digitally fluent presentation without sacrificing ATS-friendliness — a solid default for software, product, marketing, and startup roles.',
        ],
      },
      {
        heading: 'Professional — for finance, law, consulting, and corporate roles',
        paragraphs: [
          'A Professional template favors a conservative structure, minimal color, and traditional section ordering. Industries with formal hiring cultures — banking, legal, government, corporate management — tend to reward this understated, credential-forward style.',
        ],
      },
      {
        heading: 'Clean — the safest general-purpose choice',
        paragraphs: [
          'When you\'re not sure, Clean is the template to default to: strong hierarchy, generous whitespace, and no distracting design elements. It performs well across almost every industry and parses reliably in ATS software, making it a strong choice for broad job searches or career changers applying across sectors.',
        ],
      },
      {
        heading: 'Creative — for design, media, and portfolio-driven roles',
        paragraphs: [
          'A Creative template introduces more visual personality — accent colors, distinct typography pairings — appropriate for design, marketing, media, and other roles where visual judgment is part of the job. Use this style selectively: if you\'re applying to a conservative industry alongside a creative one, keep a Clean or Professional version on hand as well.',
        ],
      },
      {
        heading: 'Minimalist — for senior, academic, or research-focused roles',
        paragraphs: [
          'A Minimalist template strips formatting down to the essentials — small type, no color, dense information per line. It suits senior candidates, academics, and researchers where the expectation is that content depth speaks for itself rather than visual design.',
        ],
      },
      {
        heading: 'Executive — for leadership and management roles',
        paragraphs: [
          'An Executive template opens with a bold, full-width color banner and organizes the rest of the page around competencies and impact. It suits director-level and above candidates in almost any industry, where a resume needs to read as authoritative at a glance.',
        ],
      },
      {
        heading: 'Compact — for maximizing content on one page',
        paragraphs: [
          'A Compact template uses a dense two-column body and smaller type to fit more experience into a single page without feeling cramped. It works well for candidates with a long history who still want to keep to the one-page convention common in fast-moving industries.',
        ],
      },
      {
        heading: 'Elegant — for a refined, editorial look',
        paragraphs: [
          'An Elegant template uses centered headings, wide letter-spacing, and thin rule lines for a sophisticated, understated presentation. It suits senior professionals, consultants, and anyone who wants a template that feels more considered than a typical corporate layout.',
        ],
      },
      {
        heading: 'A quick decision guide',
        list: [
          'Applying to a tech company or startup? Try Modern.',
          'Applying to finance, law, or a traditional corporate employer? Try Professional.',
          'Not sure, or applying broadly across industries? Try Clean.',
          'Applying for a design, media, or portfolio-based role? Try Creative.',
          'Senior, academic, or research position? Try Minimalist.',
          'Applying for a director-level or leadership role? Try Executive.',
          'Long work history you need to fit on one page? Try Compact.',
          'Want a refined, editorial feel? Try Elegant.',
        ],
      },
      {
        heading: 'You can always switch',
        paragraphs: [
          'In Resumatic, your content and template are independent — you can fill in your details once and preview every template instantly to see which one presents your experience best before exporting.',
        ],
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
