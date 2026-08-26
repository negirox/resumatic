export type PersonalInfo = {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  summary: string;
};

export type Education = {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
};

export type Experience = {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
};

export type Skill = {
  id: string;
  name: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
};

export type Project = {
  id: string;
  name: string;
  description: string;
  url: string;
};

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  date: string;
};

export type ResumeStyles = {
    accentColor: string;
    fontFamily: string;
}

export type ResumeData = {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  styles: ResumeStyles;
};

export type Template =
  | 'modern'
  | 'professional'
  | 'clean'
  | 'creative'
  | 'minimalist'
  | 'executive'
  | 'compact'
  | 'elegant';

export type Action =
  | { type: 'SET_STATE'; payload: ResumeState }
  | { type: 'UPDATE_PERSONAL_INFO'; payload: Partial<PersonalInfo> }
  | { type: 'ADD_EDUCATION' }
  | { type: 'REMOVE_EDUCATION'; payload: { id: string } }
  | { type: 'UPDATE_EDUCATION'; payload: { id: string; data: Partial<Education> } }
  | { type: 'ADD_EXPERIENCE' }
  | { type: 'REMOVE_EXPERIENCE'; payload: { id: string } }
  | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; data: Partial<Experience> } }
  | { type: 'ADD_SKILL' }
  | { type: 'REMOVE_SKILL'; payload: { id: string } }
  | { type: 'UPDATE_SKILL'; payload: { id: string; data: Partial<Skill> } }
  | { type: 'ADD_PROJECT' }
  | { type: 'REMOVE_PROJECT'; payload: { id: string } }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; data: Partial<Project> } }
  | { type: 'ADD_CERTIFICATION' }
  | { type: 'REMOVE_CERTIFICATION'; payload: { id: string } }
  | { type: 'UPDATE_CERTIFICATION'; payload: { id: string; data: Partial<Certification> } }
  | { type: 'SET_TEMPLATE'; payload: Template }
  | { type: 'UPDATE_STYLES'; payload: Partial<ResumeStyles> };

export interface ResumeState {
  resumeData: ResumeData;
  template: Template;
}

export interface ResumeContextProps extends ResumeState {
  dispatch: React.Dispatch<Action>;
}
