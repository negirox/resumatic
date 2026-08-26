'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe } from 'lucide-react';

const SectionTitle = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <h3 className="text-xs font-bold uppercase tracking-wide mb-1.5 mt-3" style={{ color }}>
    {children}
  </h3>
);

export default function CompactTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;
  const accentColor = styles.accentColor;
  const fontFamily = styles.fontFamily;

  return (
    <div className="w-full h-full bg-white text-gray-800 p-8 text-xs leading-snug" style={{ fontFamily }}>
      <header className="mb-3 pb-2 border-b" style={{ borderColor: accentColor }}>
        <div className="flex items-baseline justify-between flex-wrap">
          <h1 className="text-2xl font-bold" style={{ color: accentColor }}>{personalInfo.name}</h1>
          <div className="flex items-center gap-x-3 text-[11px] text-gray-500">
            {personalInfo.email && <span className="flex items-center gap-1"><Mail size={10} />{personalInfo.email}</span>}
            {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={10} />{personalInfo.phone}</span>}
            {personalInfo.address && <span className="flex items-center gap-1"><Home size={10} />{personalInfo.address}</span>}
            {personalInfo.website && <span className="flex items-center gap-1"><Globe size={10} />{personalInfo.website}</span>}
          </div>
        </div>
      </header>

      <main>
        {personalInfo.summary && <p className="text-[11px] text-gray-600 mb-2">{personalInfo.summary}</p>}

        {experience?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Experience</SectionTitle>
            <div className="space-y-2">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-semibold">{exp.position} — <span className="font-normal italic">{exp.company}</span></h4>
                    <p className="text-gray-500 text-[10px] whitespace-nowrap">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <ul className="list-disc list-inside text-[11px] text-gray-700">
                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-x-6">
          <div>
            {education?.length > 0 && (
              <div>
                <SectionTitle color={accentColor}>Education</SectionTitle>
                <div className="space-y-1">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <p className="font-semibold">{edu.institution}</p>
                      <p className="text-[11px] text-gray-600">{edu.degree}, {edu.fieldOfStudy} &middot; {edu.startDate} - {edu.endDate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {certifications?.length > 0 && (
              <div>
                <SectionTitle color={accentColor}>Certifications</SectionTitle>
                <div className="space-y-1">
                  {certifications.map((cert) => (
                    <p key={cert.id} className="text-[11px]">
                      <span className="font-semibold">{cert.name}</span> — {cert.issuer} ({cert.date})
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            {skills?.length > 0 && (
              <div>
                <SectionTitle color={accentColor}>Skills</SectionTitle>
                <p className="text-[11px] text-gray-700">
                  {skills.map((s) => s.name).join(' • ')}
                </p>
              </div>
            )}

            {projects?.length > 0 && (
              <div>
                <SectionTitle color={accentColor}>Projects</SectionTitle>
                <div className="space-y-1">
                  {projects.map((proj) => (
                    <p key={proj.id} className="text-[11px]">
                      <span className="font-semibold">{proj.name}</span>
                      {proj.description ? ` — ${proj.description}` : ''}
                    </p>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {customSections?.map(section => section.items.length > 0 && (
          <div key={section.id}>
            <SectionTitle color={accentColor}>{section.title}</SectionTitle>
            <div className="space-y-1">
              {section.items.map(item => (
                <p key={item.id} className="text-[11px]">
                  <span className="font-semibold">{item.heading}</span>
                  {item.subheading ? ` — ${item.subheading}` : ''}
                  {item.date ? ` (${item.date})` : ''}
                  {item.description ? `: ${item.description}` : ''}
                </p>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
