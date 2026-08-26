'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe } from 'lucide-react';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3 mt-4">{children}</h3>
);

export default function CleanTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;

    const accentColor = styles.accentColor;
    const fontFamily = styles.fontFamily;

    return (
        <div className="w-full h-full bg-white text-gray-700 p-10 text-sm" style={{fontFamily}}>
            <header className="mb-8">
                <h1 className="text-5xl font-light tracking-wider" style={{color: accentColor}}>{personalInfo.name}</h1>
                <div className="flex items-center gap-x-6 gap-y-1 text-xs text-gray-500 mt-3 flex-wrap">
                    {personalInfo.email && <span className="flex items-center gap-2"><Mail size={14} />{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-2"><Phone size={14} />{personalInfo.phone}</span>}
                    {personalInfo.address && <span className="flex items-center gap-2"><Home size={14} />{personalInfo.address}</span>}
                    {personalInfo.website && <a href={`//${personalInfo.website}`} className="flex items-center gap-2 hover:underline"><Globe size={14} />{personalInfo.website}</a>}
                </div>
            </header>
            
            <main>
                {personalInfo.summary && <div>
                    <p className="leading-relaxed text-base">{personalInfo.summary}</p>
                </div>}

                {experience?.length > 0 && <div>
                    <SectionTitle>Experience</SectionTitle>
                    <div className="space-y-4">
                        {experience.map(exp => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-semibold text-base">{exp.position}</h4>
                                    <p className="text-gray-500 text-xs">{exp.startDate} - {exp.endDate}</p>
                                </div>
                                <p className="italic text-sm">{exp.company}</p>
                                <ul className="list-disc list-inside mt-2 space-y-1 text-xs">
                                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>}

                {education?.length > 0 && <div>
                    <SectionTitle>Education</SectionTitle>
                    <div className="space-y-2">
                        {education.map(edu => (
                            <div key={edu.id} className="flex justify-between">
                                <div>
                                    <h4 className="font-semibold text-base">{edu.institution}</h4>
                                    <p>{edu.degree}, {edu.fieldOfStudy}</p>
                                </div>
                                <p className="text-gray-500 text-xs text-right">{edu.startDate} - {edu.endDate}</p>
                            </div>
                        ))}
                    </div>
                </div>}

                {skills?.length > 0 && <div>
                    <SectionTitle>Skills</SectionTitle>
                    <div className="flex flex-wrap gap-2">
                        {skills.map(skill => <span key={skill.id} className="text-sm">{skill.name}</span>).reduce((prev, curr) => [prev, ' • ', curr] as any)}
                    </div>
                </div>}

                {projects?.length > 0 && <div>
                    <SectionTitle>Projects</SectionTitle>
                    <div className="space-y-3">
                        {projects.map(proj => (
                            <div key={proj.id}>
                                 <div className="flex items-baseline gap-2">
                                    <h4 className="font-semibold text-base">{proj.name}</h4>
                                    {proj.url && <a href={`//${proj.url}`} className="hover:underline text-xs" style={{color: accentColor}}>{proj.url}</a>}
                                </div>
                                <p className="text-xs mt-1">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>}
                
                {certifications?.length > 0 && <div>
                    <SectionTitle>Certifications & Awards</SectionTitle>
                     <div className="space-y-2">
                        {certifications.map(cert => (
                            <div key={cert.id} className="flex justify-between">
                                <div>
                                    <h4 className="font-semibold text-base">{cert.name}</h4>
                                    <p>{cert.issuer}</p>
                                </div>
                                <p className="text-gray-500 text-xs text-right">{cert.date}</p>
                            </div>
                        ))}
                    </div>
                </div>}

                {customSections?.map(section => section.items.length > 0 && (
                    <div key={section.id}>
                        <SectionTitle>{section.title}</SectionTitle>
                        <div className="space-y-2">
                            {section.items.map(item => (
                                <div key={item.id} className="flex justify-between">
                                    <div>
                                        <h4 className="font-semibold text-base">{item.heading}</h4>
                                        {item.subheading && <p>{item.subheading}</p>}
                                        {item.description && <p className="text-xs text-gray-500">{item.description}</p>}
                                    </div>
                                    {item.date && <p className="text-gray-500 text-xs text-right">{item.date}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}
