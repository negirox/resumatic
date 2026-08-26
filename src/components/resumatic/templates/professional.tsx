'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe } from 'lucide-react';

const SectionTitle = ({ children, color }: { children: React.ReactNode, color: string }) => (
    <h3 className="text-xl font-bold text-gray-700 tracking-wide border-b-2 pb-1 mb-3" style={{borderColor: color}}>{children}</h3>
);

export default function ProfessionalTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;
    
    const accentColor = styles.accentColor;
    const fontFamily = styles.fontFamily;

    return (
        <div className="w-full h-full bg-white text-gray-800 p-8 text-base" style={{fontFamily}}>
            <header className="text-center mb-6">
                <h1 className="text-4xl font-bold" style={{color: accentColor}}>{personalInfo.name}</h1>
                <div className="flex justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-600 mt-2 flex-wrap">
                    {personalInfo.email && <span className="flex items-center gap-1"><Mail size={12} />{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-1"><Phone size={12} />{personalInfo.phone}</span>}
                    {personalInfo.address && <span className="flex items-center gap-1"><Home size={12} />{personalInfo.address}</span>}
                    {personalInfo.website && <span className="flex items-center gap-1"><Globe size={12} />{personalInfo.website}</span>}
                </div>
            </header>

            <main className="space-y-5">
                {personalInfo.summary && <div>
                    <SectionTitle color={accentColor}>Summary</SectionTitle>
                    <p className="text-sm leading-relaxed">{personalInfo.summary}</p>
                </div>}

                {experience?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Experience</SectionTitle>
                    <div className="space-y-4">
                        {experience.map(exp => (
                            <div key={exp.id} className="text-sm">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold">{exp.position}</h4>
                                    <p className="text-gray-500">{exp.startDate} - {exp.endDate}</p>
                                </div>
                                <p className="italic">{exp.company}</p>
                                <ul className="list-disc list-inside mt-1 text-xs space-y-1">
                                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>}

                {education?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Education</SectionTitle>
                    <div className="space-y-2">
                        {education.map(edu => (
                            <div key={edu.id} className="text-sm flex justify-between">
                                <div>
                                    <h4 className="font-bold">{edu.institution}</h4>
                                    <p>{edu.degree} in {edu.fieldOfStudy}</p>
                                </div>
                                <p className="text-gray-500">{edu.startDate} - {edu.endDate}</p>
                            </div>
                        ))}
                    </div>
                </div>}
                
                {skills?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Skills</SectionTitle>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
                        {skills.map(skill => <span key={skill.id} className="bg-gray-200 px-2 py-1 rounded">{skill.name}</span>)}
                    </div>
                </div>}

                {projects?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Projects</SectionTitle>
                    <div className="space-y-4">
                        {projects.map(proj => (
                            <div key={proj.id} className="text-sm">
                                 <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold">{proj.name}</h4>
                                    {proj.url && <a href={`//${proj.url}`} className="hover:underline text-xs" style={{color: accentColor}}>{proj.url}</a>}
                                </div>
                                <p className="text-xs">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>}
                
                {certifications?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Certifications & Awards</SectionTitle>
                    <div className="space-y-2">
                        {certifications.map(cert => (
                            <div key={cert.id} className="text-sm flex justify-between">
                                <div>
                                    <h4 className="font-bold">{cert.name}</h4>
                                    <p>{cert.issuer}</p>
                                </div>
                                <p className="text-gray-500">{cert.date}</p>
                            </div>
                        ))}
                    </div>
                </div>}

                {customSections?.map(section => section.items.length > 0 && (
                    <div key={section.id}>
                        <SectionTitle color={accentColor}>{section.title}</SectionTitle>
                        <div className="space-y-4">
                            {section.items.map(item => (
                                <div key={item.id} className="text-sm flex justify-between">
                                    <div>
                                        <h4 className="font-bold">{item.heading}</h4>
                                        {item.subheading && <p>{item.subheading}</p>}
                                        {item.description && <p className="text-xs">{item.description}</p>}
                                    </div>
                                    {item.date && <p className="text-gray-500">{item.date}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}
