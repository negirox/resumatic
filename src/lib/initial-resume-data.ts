import type { ResumeData } from './types';

export const initialResumeData: ResumeData = {
  personalInfo: {
    name: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '123-456-7890',
    address: '123 Main St, Anytown, USA',
    website: 'janedoe.com',
    summary: 'A passionate and creative professional with 5+ years of experience in web development and design. Proven ability to build beautiful and functional user interfaces. Seeking to leverage my skills to build innovative solutions.'
  },
  education: [
    {
      id: 'edu-1',
      institution: 'State University',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      startDate: '2015-09',
      endDate: '2019-05',
    },
  ],
  experience: [
    {
      id: 'exp-1',
      company: 'Tech Corp',
      position: 'Frontend Developer',
      startDate: '2019-06',
      endDate: 'Present',
      description: '- Developed and maintained responsive web applications using React and Next.js.\n- Collaborated with designers and backend developers to create seamless user experiences.\n- Improved website performance by 20% through code optimization and lazy loading.',
    },
    {
      id: 'exp-2',
      company: 'Web Solutions LLC',
      position: 'Junior Web Developer',
      startDate: '2018-05',
      endDate: '2019-05',
      description: '- Assisted in the development of client websites using HTML, CSS, and JavaScript.\n- Conducted testing and debugging to ensure cross-browser compatibility.',
    },
  ],
  skills: [
    { id: 'skill-1', name: 'JavaScript', level: 'Expert' },
    { id: 'skill-2', name: 'React', level: 'Expert' },
    { id: 'skill-3', name: 'Next.js', level: 'Advanced' },
    { id: 'skill-4', name: 'TypeScript', level: 'Advanced' },
    { id: 'skill-5', name: 'Node.js', level: 'Intermediate' },
    { id: 'skill-6', name: 'Figma', level: 'Intermediate' },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Portfolio Website',
      description: 'A personal portfolio website to showcase my projects and skills. Built with Next.js and Tailwind CSS.',
      url: 'janedoe.com',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Certified React Developer',
      issuer: 'React University',
      date: '2021-08',
    },
  ],
  customSections: [],
  styles: {
    accentColor: 'hsl(221, 68%, 32%)',
    fontFamily: 'Inter',
  }
};
