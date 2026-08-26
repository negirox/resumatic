'use client';
import type { ResumeData } from '@/lib/types';
import { Separator } from '@/components/ui/separator';

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3 mt-5">{children}</h3>
);

export default function MinimalistTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;

    const accentColor = styles.accentColor;
    const fontFamily = styles.fontFamily;
    
    return (
        <div className="w-full h-full bg-white text-gray-800 p-12 font-light text-sm tracking-wide" style={{fontFamily}}>
            <header className="mb-10 text-center">
                <h1 className="text-3xl tracking-widest uppercase">{personalInfo.name}</h1>
                <p className="mt-2 text-base text-gray-600">{personalInfo.summary}</p>
            </header>
            
            <main>
                <div className="grid grid-cols-3 gap-10">
                    {/* Main Column */}
                    <div className="col-span-2">
                        {experience?.length > 0 && <div>
                            <SectionTitle>Experience</SectionTitle>
                            <div className="space-y-5">
                                {experience.map(exp => (
                                    <div key={exp.id}>
                                        <div className="flex justify-between items-baseline">
                                            <h4 className="font-normal text-base">{exp.position}</h4>
                                            <p className="text-gray-500 text-xs">{exp.startDate} - {exp.endDate}</p>
                                        </div>
                                        <p className="text-sm text-gray-600">{exp.company}</p>
                                        <ul className="mt-2 space-y-1 text-xs text-gray-500">
                                            {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        </div>}

                         {projects?.length > 0 && <div>
                            <SectionTitle>Projects</SectionTitle>
                            <div className="space-y-4">
                                {projects.map(proj => (
                                    <div key={proj.id}>
                                         <div className="flex items-baseline gap-2">
                                            <h4 className="font-normal text-base">{proj.name}</h4>
                                            {proj.url && <a href={`//${proj.url}`} className="hover:underline text-xs" style={{color: accentColor}}>{proj.url}</a>}
                                        </div>
                                        <p className="text-xs mt-1 text-gray-500">{proj.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>}
                        {certifications?.length > 0 && <div>
                            <SectionTitle>Certifications & Awards</SectionTitle>
                            <div className="space-y-3">
                                {certifications.map(cert => (
                                     <div key={cert.id} className="text-xs">
                                        <h4 className="font-normal text-sm">{cert.name}</h4>
                                        <p className="text-gray-600">{cert.issuer}</p>
                                        <p className="text-gray-400">{cert.date}</p>
                                    </div>
                                ))}
                            </div>
                        </div>}

                        {customSections?.map(section => section.items.length > 0 && (
                            <div key={section.id}>
                                <SectionTitle>{section.title}</SectionTitle>
                                <div className="space-y-3">
                                    {section.items.map(item => (
                                        <div key={item.id}>
                                            <div className="flex items-baseline gap-2">
                                                <h4 className="font-normal text-base">{item.heading}</h4>
                                                {item.date && <span className="text-gray-500 text-xs">{item.date}</span>}
                                            </div>
                                            {item.subheading && <p className="text-sm text-gray-600">{item.subheading}</p>}
                                            {item.description && <p className="text-xs mt-1 text-gray-500">{item.description}</p>}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Sidebar Column */}
                    <div className="col-span-1">
                        <div>
                            <SectionTitle>Contact</SectionTitle>
                            <div className="space-y-1 text-xs">
                                {personalInfo.email && <p>{personalInfo.email}</p>}
                                {personalInfo.phone && <p>{personalInfo.phone}</p>}
                                {personalInfo.address && <p>{personalInfo.address}</p>}
                                {personalInfo.website && <p><a href={`//${personalInfo.website}`} className="hover:underline" style={{color: accentColor}}>{personalInfo.website}</a></p>}
                            </div>
                        </div>

                        {education?.length > 0 && <div>
                            <SectionTitle>Education</SectionTitle>
                            <div className="space-y-3">
                                {education.map(edu => (
                                    <div key={edu.id} className="text-xs">
                                        <h4 className="font-normal text-sm">{edu.institution}</h4>
                                        <p className="text-gray-600">{edu.degree}</p>
                                        <p className="text-gray-500">{edu.fieldOfStudy}</p>
                                        <p className="text-gray-400">{edu.startDate} - {edu.endDate}</p>
                                    </div>
                                ))}
                            </div>
                        </div>}

                        {skills?.length > 0 && <div>
                            <SectionTitle>Skills</SectionTitle>
                            <div className="space-y-1 text-xs">
                                {skills.map(skill => <p key={skill.id}>{skill.name}</p>)}
                            </div>
                        </div>}
                    </div>
                </div>
            </main>
        </div>
    );
}
