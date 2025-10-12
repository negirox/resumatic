'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Card, CardContent } from '@/components/ui/card';
import ModernTemplate from './templates/modern';
import ProfessionalTemplate from './templates/professional';
import CleanTemplate from './templates/clean';
import CreativeTemplate from './templates/creative';
import MinimalistTemplate from './templates/minimalist';

const templates = {
  modern: ModernTemplate,
  professional: ProfessionalTemplate,
  clean: CleanTemplate,
  creative: CreativeTemplate,
  minimalist: MinimalistTemplate,
};

export default function ResumePreview() {
  const { resumeData, template } = useContext(ResumeContext);
  const SelectedTemplate = templates[template];

  return (
    <Card className="shadow-lg">
        <CardContent className="p-2 md:p-4">
            <div id="resume-preview" className="w-full aspect-[8.5/11] bg-white text-black overflow-hidden shadow-2xl">
              <div className="w-[816px] h-[1056px] origin-top-left lg:scale-[0.8] xl:scale-100 md:scale-[0.6] sm:scale-[0.4] scale-[0.35]">
                  <div id="resume-content" className="w-[816px] h-[1056px]">
                      {SelectedTemplate && <SelectedTemplate data={resumeData} />}
                  </div>
              </div>
            </div>
        </CardContent>
    </Card>
  );
}
