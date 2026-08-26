'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe } from 'lucide-react';
import { withLightness } from '@/lib/color-utils';

const SectionTitle = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <h3
    className="text-sm font-bold uppercase tracking-widest pb-2 mb-3 border-b-2"
    style={{ color, borderColor: color }}
  >
    {children}
  </h3>
);

export default function ExecutiveTemplate({ data }: { data: ResumeData }) {
  const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;
  const accentColor = styles.accentColor;
  const fontFamily = styles.fontFamily;

  return (
    <div className="w-full h-full bg-white text-gray-800 text-sm" style={{ fontFamily }}>
      <header className="px-10 py-8" style={{ backgroundColor: accentColor }}>
        <h1 className="text-4xl font-bold text-white tracking-tight">{personalInfo.name}</h1>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs mt-3" style={{ color: withLightness(accentColor, 92) }}>
          {personalInfo.email && <span className="flex items-center gap-1.5"><Mail size={12} />{personalInfo.email}</span>}
          {personalInfo.phone && <span className="flex items-center gap-1.5"><Phone size={12} />{personalInfo.phone}</span>}
          {personalInfo.address && <span className="flex items-center gap-1.5"><Home size={12} />{personalInfo.address}</span>}
          {personalInfo.website && <span className="flex items-center gap-1.5"><Globe size={12} />{personalInfo.website}</span>}
        </div>
      </header>

      <main className="px-10 py-6 space-y-5">
        {personalInfo.summary && (
          <div>
            <p className="text-sm leading-relaxed italic text-gray-600">{personalInfo.summary}</p>
          </div>
        )}

        {experience?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Professional Experience</SectionTitle>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-base">{exp.position}</h4>
                    <p className="text-gray-500 text-xs">{exp.startDate} - {exp.endDate}</p>
                  </div>
                  <p className="font-semibold text-xs" style={{ color: accentColor }}>{exp.company}</p>
                  <ul className="list-disc list-inside mt-1.5 space-y-1 text-xs text-gray-700">
                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-8">
          {education?.length > 0 && (
            <div>
              <SectionTitle color={accentColor}>Education</SectionTitle>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <p className="font-bold text-sm">{edu.institution}</p>
                    <p>{edu.degree}, {edu.fieldOfStudy}</p>
                    <p className="text-gray-500">{edu.startDate} - {edu.endDate}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {certifications?.length > 0 && (
            <div>
              <SectionTitle color={accentColor}>Certifications</SectionTitle>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert.id} className="text-xs">
                    <p className="font-bold text-sm">{cert.name}</p>
                    <p>{cert.issuer}</p>
                    <p className="text-gray-500">{cert.date}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {skills?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Core Competencies</SectionTitle>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="text-xs font-medium px-3 py-1 rounded"
                  style={{ backgroundColor: withLightness(accentColor, 94), color: withLightness(accentColor, 30) }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {projects?.length > 0 && (
          <div>
            <SectionTitle color={accentColor}>Key Projects</SectionTitle>
            <div className="space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-sm">{proj.name}</h4>
                    {proj.url && <a href={`//${proj.url}`} className="hover:underline" style={{ color: accentColor }}>{proj.url}</a>}
                  </div>
                  <p className="text-gray-700">{proj.description}</p>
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
                <div key={item.id} className="text-xs">
                  <div className="flex justify-between items-baseline">
                    <h4 className="font-bold text-sm">{item.heading}</h4>
                    {item.date && <p className="text-gray-500">{item.date}</p>}
                  </div>
                  {item.subheading && <p className="font-semibold" style={{ color: accentColor }}>{item.subheading}</p>}
                  {item.description && <p className="text-gray-700 mt-1">{item.description}</p>}
                </div>
              ))}
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}
