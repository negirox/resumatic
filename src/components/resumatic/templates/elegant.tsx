'use client';
import type { ResumeData } from '@/lib/types';

const SectionTitle = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <div className="flex items-center gap-3 my-4">
    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap" style={{ color }}>
      {children}
    </h3>
    <div className="h-px flex-1 bg-gray-300" />
  </div>
);

export default function ElegantTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;
  const accentColor = styles.accentColor;
  const fontFamily = styles.fontFamily;

  return (
    <div className="w-full h-full bg-white text-gray-800 px-12 py-10 text-sm" style={{ fontFamily }}>
      <header className="text-center mb-2">
        <h1 className="text-3xl tracking-[0.15em] uppercase" style={{ color: accentColor }}>{personalInfo.name}</h1>
        <div className="flex justify-center items-center gap-x-4 text-[11px] text-gray-500 mt-2 flex-wrap">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>&middot; {personalInfo.phone}</span>}
          {personalInfo.address && <span>&middot; {personalInfo.address}</span>}
          {personalInfo.website && <span>&middot; {personalInfo.website}</span>}
        </div>
      </header>

      <main>
        {personalInfo.summary && (
          <p className="text-center text-sm italic text-gray-600 leading-relaxed mt-4 max-w-2xl mx-auto">
            {personalInfo.summary}
          </p>
        )}

        {experience?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Experience</SectionTitle>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-base">{exp.position}</h4>
                    <p className="text-gray-500 text-xs">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <p className="text-xs italic text-gray-600">{exp.company}</p>
                  <ul className="list-disc list-inside mt-1.5 space-y-1 text-xs text-gray-700">
                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        {education?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Education</SectionTitle>
            <div className="space-y-2">
              {education.map((edu) => (
                <div key={edu.id} className="flex justify-between">
                  <div>
                    <h4 className="font-semibold text-base">{edu.institution}</h4>
                    <p className="text-xs text-gray-600">{edu.degree}, {edu.fieldOfStudy}</p>
                  </div>
                  <p className="text-gray-500 text-xs">{edu.startDate} - {edu.endDate}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {skills?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Skills</SectionTitle>
            <p className="text-xs text-gray-700 text-center">{skills.map((s) => s.name).join('  •  ')}</p>
          </div>
        )}

        {certifications?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Certifications &amp; Awards</SectionTitle>
            <div className="space-y-2">
              {certifications.map((cert) => (
                <div key={cert.id} className="flex justify-between">
                  <div>
                    <h4 className="font-semibold text-sm">{cert.name}</h4>
                    <p className="text-xs text-gray-600">{cert.issuer}</p>
                  </div>
                  <p className="text-gray-500 text-xs">{cert.date}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {projects?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Projects</SectionTitle>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold text-sm">{proj.name}</h4>
                    {proj.url && <a href={`//${proj.url}`} className="hover:underline text-xs" style={{ color: accentColor }}>{proj.url}</a>}
                  </div>
                  <p className="text-xs text-gray-600">{proj.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {customSections?.map(section => section.items.length > 0 && (
          <div key={section.id}>
            <SectionTitle color={accentColor}>{section.title}</SectionTitle>
            <div className="space-y-3">
              {section.items.map(item => (
                <div key={item.id} className="flex justify-between">
                  <div>
                    <h4 className="font-semibold text-sm">{item.heading}</h4>
                    {item.subheading && <p className="text-xs text-gray-600">{item.subheading}</p>}
                    {item.description && <p className="text-xs text-gray-600">{item.description}</p>}
                  </div>
                  {item.date && <p className="text-gray-500 text-xs">{item.date}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
