'use client';
import type { ResumeData } from '@/lib/types';
import { Mail, Phone, Home, Globe, Star, Zap, Rocket, Award, ListPlus } from 'lucide-react';

const SectionTitle = ({ icon, children }: { icon: React.ReactNode, children: React.ReactNode }) => (
    <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-4 mt-6">
        {icon}
        <span>{children}</span>
    </h3>
);

export default function CreativeTemplate({ data }: { data: ResumeData }) {
    const { personalInfo, experience, education, skills, projects, certifications, customSections, styles } = data;

    const accentColor = styles.accentColor;
    const fontFamily = styles.fontFamily;

    return (
        <div className="w-full h-full bg-slate-50 text-gray-800 p-8 flex flex-col text-sm" style={{fontFamily}}>
            <header className="text-center mb-8 relative">
                <div className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center" style={{backgroundColor: accentColor}}>
                    <span className="text-4xl font-bold text-white">{personalInfo.name.charAt(0)}</span>
                </div>
                <h1 className="text-4xl font-extrabold tracking-tighter" style={{color: accentColor}}>{personalInfo.name}</h1>
                <div className="flex justify-center items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-3 flex-wrap">
                    {personalInfo.email && <span className="flex items-center gap-2"><Mail size={14} />{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-2"><Phone size={14} />{personalInfo.phone}</span>}
                    {personalInfo.address && <span className="flex items-center gap-2"><Home size={14} />{personalInfo.address}</span>}
                    {personalInfo.website && <a href={`//${personalInfo.website}`} className="flex items-center gap-2 hover:underline" style={{color: accentColor}}><Globe size={14} />{personalInfo.website}</a>}
                </div>
            </header>
            
            <main className='space-y-4'>
                {personalInfo.summary && <div>
                    <p className="text-center text-base italic leading-relaxed bg-teal-100/50 p-4 rounded-lg">{personalInfo.summary}</p>
                </div>}

                {experience?.length > 0 && <div>
                    <SectionTitle icon={<Zap style={{color: accentColor}} />}>Experience</SectionTitle>
                    <div className="space-y-4 border-l-2 pl-4" style={{borderColor: accentColor}}>
                        {experience.map(exp => (
                            <div key={exp.id} className="relative">
                                <div className="absolute -left-[21px] top-1 w-4 h-4 bg-white border-2 rounded-full" style={{borderColor: accentColor}}></div>
                                <h4 className="font-bold text-lg">{exp.position} at <span style={{color: accentColor}}>{exp.company}</span></h4>
                                <p className="text-gray-500 text-xs mb-1">{exp.startDate} - {exp.endDate}</p>
                                <ul className="list-disc pl-5 mt-2 space-y-1 text-xs text-gray-600">
                                    {exp.description.split('\n').map((line, i) => line && <li key={i}>{line.replace(/^- /, '')}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>}

                <div className="grid grid-cols-2 gap-8">
                    {education?.length > 0 && <div>
                        <SectionTitle icon={<Star className="text-amber-500" />}>Education</SectionTitle>
                        <div className="space-y-3">
                            {education.map(edu => (
                                <div key={edu.id}>
                                    <h4 className="font-semibold text-base">{edu.institution}</h4>
                                    <p className='text-sm'>{edu.degree}</p>
                                    <p className='text-xs italic text-gray-600'>{edu.fieldOfStudy}</p>
                                    <p className="text-gray-500 text-xs">{edu.startDate} - {edu.endDate}</p>
                                </div>
                            ))}
                        </div>
                    </div>}

                    {skills?.length > 0 && <div>
                        <SectionTitle icon={<Rocket className="text-indigo-500" />}>Skills</SectionTitle>
                        <div className="flex flex-wrap gap-2">
                            {skills.map(skill => (
                                <div key={skill.id} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                                    {skill.name}
                                </div>
                            ))}
                        </div>
                    </div>}
                </div>

                {certifications?.length > 0 && <div>
                    <SectionTitle icon={<Award className="text-emerald-500" />}>Certifications & Awards</SectionTitle>
                    <div className="space-y-3">
                        {certifications.map(cert => (
                            <div key={cert.id} className='bg-white p-3 rounded-lg shadow-sm'>
                                <h4 className="font-semibold">{cert.name}</h4>
                                <p className='text-sm text-gray-600'>{cert.issuer}</p>
                                <p className="text-gray-500 text-xs">{cert.date}</p>
                            </div>
                        ))}
                    </div>
                </div>}


                {projects?.length > 0 && <div>
                    <SectionTitle icon={<Rocket className="text-rose-500" />}>Projects</SectionTitle>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projects.map(proj => (
                            <div key={proj.id} className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                                <h4 className="font-bold">{proj.name}</h4>
                                {proj.url && <a href={`//${proj.url}`} className="hover:underline text-xs break-all" style={{color: accentColor}}>{proj.url}</a>}
                                <p className="text-xs mt-2">{proj.description}</p>
                            </div>
                        ))}
                    </div>
                </div>}

                {customSections?.map(section => section.items.length > 0 && (
                    <div key={section.id}>
                        <SectionTitle icon={<ListPlus style={{color: accentColor}} />}>{section.title}</SectionTitle>
                        <div className="space-y-3">
                            {section.items.map(item => (
                                <div key={item.id} className="bg-white p-3 rounded-lg shadow-sm">
                                    <div className="flex justify-between items-baseline">
                                        <h4 className="font-semibold">{item.heading}</h4>
                                        {item.date && <p className="text-gray-500 text-xs">{item.date}</p>}
                                    </div>
                                    {item.subheading && <p className="text-sm text-gray-600">{item.subheading}</p>}
                                    {item.description && <p className="text-xs mt-1">{item.description}</p>}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </main>
        </div>
    );
}
