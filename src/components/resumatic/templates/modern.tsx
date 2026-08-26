'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { withLightness } from '@/lib/color-utils';

const SectionTitle = ({ children, color }: { children: React.ReactNode, color: string }) => (
    <h3 className="text-lg font-bold pb-1 mb-2" style={{color: color, borderBottomColor: color}}>
        <span style={{borderBottom: `2px solid ${color}`}}>{children}</span>
    </h3>
);

export default function ModernTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;
    const accentColor = styles.accentColor;
    const fontFamily = styles.fontFamily;
    
    return (
        <div className="w-full h-full bg-white text-gray-800 flex text-sm" style={{fontFamily}}>
            {/* Left Column */}
            <div className="w-1/3 p-6" style={{backgroundColor: withLightness(accentColor, 97)}}>
                <h1 className="text-3xl font-bold leading-tight" style={{color: accentColor}}>{personalInfo.name}</h1>
                
                <div className="mt-6">
                    <h2 className="text-base font-semibold uppercase tracking-wider mb-2" style={{color: accentColor}}>Contact</h2>
                    <div className="space-y-2 text-xs">
                        {personalInfo.email && <p className="flex items-center gap-2"><Mail size={12} /><span>{personalInfo.email}</span></p>}
                        {personalInfo.phone && <p className="flex items-center gap-2"><Phone size={12} /><span>{personalInfo.phone}</span></p>}
                        {personalInfo.address && <p className="flex items-center gap-2"><Home size={12} /><span>{personalInfo.address}</span></p>}
                        {personalInfo.website && <p className="flex items-center gap-2"><Globe size={12} /><span>{personalInfo.website}</span></p>}
                    </div>
                </div>

                {skills?.length > 0 && <div className="mt-6">
                    <h2 className="text-base font-semibold uppercase tracking-wider mb-2" style={{color: accentColor}}>Skills</h2>
                    <ul className="space-y-1 text-xs list-disc list-inside">
                        {skills.map(skill => <li key={skill.id}>{skill.name} <span className="text-gray-500">({skill.level})</span></li>)}
                    </ul>
                </div>}

                {education?.length > 0 && <div className="mt-6">
                    <h2 className="text-base font-semibold uppercase tracking-wider mb-2" style={{color: accentColor}}>Education</h2>
                    {education.map((edu, index) => (
                        <div key={edu.id} className="text-xs">
                            <p className="font-bold">{edu.institution}</p>
                            <p>{edu.degree}</p>
                            <p className="italic">{edu.fieldOfStudy}</p>
                            <p className="text-gray-500">{edu.startDate} - {edu.endDate}</p>
                            {index < education.length - 1 && <Separator className="my-2" style={{backgroundColor: withLightness(accentColor, 80)}} />}
                        </div>
                    ))}
                </div>}
                 {certifications?.length > 0 && <div className="mt-6">
                    <h2 className="text-base font-semibold uppercase tracking-wider mb-2" style={{color: accentColor}}>Certifications</h2>
                    {certifications.map((cert, index) => (
                        <div key={cert.id} className="text-xs">
                            <p className="font-bold">{cert.name}</p>
                            <p>{cert.issuer}</p>
                            <p className="text-gray-500">{cert.date}</p>
                            {index < certifications.length - 1 && <Separator className="my-2" style={{backgroundColor: withLightness(accentColor, 80)}} />}
                        </div>
                    ))}
                </div>}
            </div>

            {/* Right Column */}
            <div className="w-2/3 p-6 space-y-4">
                {personalInfo.summary && <div>
                    <SectionTitle color={accentColor}>Summary</SectionTitle>
                    <p className="text-xs leading-relaxed">{personalInfo.summary}</p>
                </div>}

                {experience?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Experience</SectionTitle>
                    <div className="space-y-3">
                        {experience.map(exp => (
                            <div key={exp.id} className="text-xs">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold">{exp.position}</h4>
                                    <p className="text-gray-500 text-right">{exp.startDate} - {exp.endDate}</p>
                                </div>
                                <p className="italic">{exp.company}</p>
                                <ul className="list-disc list-inside mt-1 space-y-1">
                                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>}
                
                {projects?.length > 0 && <div>
                    <SectionTitle color={accentColor}>Projects</SectionTitle>
                    <div className="space-y-3">
                        {projects.map(proj => (
                            <div key={proj.id} className="text-xs">
                                <div className="flex justify-between items-baseline">
                                    <h4 className="font-bold">{proj.name}</h4>
                                    {proj.url && <a href={`//${proj.url}`} className="hover:underline" style={{color: accentColor}}>{proj.url}</a>}
                                </div>
                                <p>{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>}

                {customSections?.map(section => section.items.length > 0 && (
                    <div key={section.id}>
                        <SectionTitle color={accentColor}>{section.title}</SectionTitle>
                        <div className="space-y-3">
                            {section.items.map(item => (
                                <div key={item.id} className="text-xs">
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-bold">{item.heading}</h4>
                                        {item.date && <p className="text-gray-500 text-right">{item.date}</p>}
                                    </div>
                                    {item.subheading && <p className="italic">{item.subheading}</p>}
                                    {item.description && <p className="mt-1">{item.description}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
