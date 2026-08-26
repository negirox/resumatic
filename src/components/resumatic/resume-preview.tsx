'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Card, CardContent } from '@/components/ui/card';
import ModernTemplate from './templates/modern';
import ProfessionalTemplate from './templates/professional';
import CleanTemplate from './templates/clean';
import CreativeTemplate from './templates/creative';
import MinimalistTemplate from './templates/minimalist';
import ExecutiveTemplate from './templates/executive';
import CompactTemplate from './templates/compact';
import ElegantTemplate from './templates/elegant';

const templates = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  clean: CleanTemplate,
  creative: CreativeTemplate,
  minimalist: MinimalistTemplate,
  executive: ExecutiveTemplate,
  compact: CompactTemplate,
  elegant: ElegantTemplate,
};

export default function ResumePreview() {
  const { resumeData, template } = useContext(ResumeContext);
  const SelectedTemplate = templates[template];

  const resumeStyles = {
    '--accent-color': resumeData.styles.accentColor,
    '--font-family': resumeData.styles.fontFamily,
    'height' : 'auto'
  } as React.CSSProperties;

  return (
    <Card className="shadow-lg">
      <CardContent className="p-2 md:p-4">
        <div
          id="resume-preview"
          className="w-full aspect-[8.5/11] overflow-auto bg-gray-100"
        >
          <div
            id="resume-content"
            className="w-[816px] h-[1056px] bg-white text-black shadow-2xl mx-auto"
            style={resumeStyles}
          >
            {SelectedTemplate && <SelectedTemplate data={resumeData} />}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
