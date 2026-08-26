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

/** A single entry inside a user-defined custom section (e.g. one language, one volunteer role, one publication). */
export type CustomSectionItem = {
  id: string;
  heading: string;
  subheading: string;
  date: string;
  description: string;
};

/** A user-defined section (e.g. "Languages", "Volunteering", "Publications", "References") not covered by the built-in section types. */
export type CustomSection = {
  id: string;
  title: string;
  items: CustomSectionItem[];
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
  customSections: CustomSection[];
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

/** Direction to move an entry within a reorderable list. */
export type MoveDirection = 'up' | 'down';

export type Action =
  | { type: 'SET_STATE'; payload: ResumeState }
  | { type: 'UPDATE_PERSONAL_INFO'; payload: Partial<PersonalInfo> }
  | { type: 'ADD_EDUCATION' }
  | { type: 'REMOVE_EDUCATION'; payload: { id: string } }
  | { type: 'UPDATE_EDUCATION'; payload: { id: string; data: Partial<Education> } }
  | { type: 'MOVE_EDUCATION'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_EXPERIENCE' }
  | { type: 'REMOVE_EXPERIENCE'; payload: { id: string } }
  | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; data: Partial<Experience> } }
  | { type: 'MOVE_EXPERIENCE'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_SKILL' }
  | { type: 'REMOVE_SKILL'; payload: { id: string } }
  | { type: 'UPDATE_SKILL'; payload: { id: string; data: Partial<Skill> } }
  | { type: 'MOVE_SKILL'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_PROJECT' }
  | { type: 'REMOVE_PROJECT'; payload: { id: string } }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; data: Partial<Project> } }
  | { type: 'MOVE_PROJECT'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_CERTIFICATION' }
  | { type: 'REMOVE_CERTIFICATION'; payload: { id: string } }
  | { type: 'UPDATE_CERTIFICATION'; payload: { id: string; data: Partial<Certification> } }
  | { type: 'MOVE_CERTIFICATION'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_CUSTOM_SECTION'; payload: { title: string } }
  | { type: 'REMOVE_CUSTOM_SECTION'; payload: { id: string } }
  | { type: 'UPDATE_CUSTOM_SECTION_TITLE'; payload: { id: string; title: string } }
  | { type: 'MOVE_CUSTOM_SECTION'; payload: { id: string; direction: MoveDirection } }
  | { type: 'ADD_CUSTOM_SECTION_ITEM'; payload: { sectionId: string } }
  | { type: 'REMOVE_CUSTOM_SECTION_ITEM'; payload: { sectionId: string; itemId: string } }
  | { type: 'UPDATE_CUSTOM_SECTION_ITEM'; payload: { sectionId: string; itemId: string; data: Partial<CustomSectionItem> } }
  | { type: 'MOVE_CUSTOM_SECTION_ITEM'; payload: { sectionId: string; itemId: string; direction: MoveDirection } }
  | { type: 'SET_TEMPLATE'; payload: Template }
  | { type: 'UPDATE_STYLES'; payload: Partial<ResumeStyles> };

export interface ResumeState {
  resumeData: ResumeData;
  template: Template;
}

export interface ResumeListEntry {
  id: string;
  name: string;
  updatedAt: number;
}

export interface ResumeContextProps extends ResumeState {
  dispatch: React.Dispatch<Action>;
  undo: () => void;
  redo: () => void;
  canUndo: boolean;
  canRedo: boolean;
  resumeList: ResumeListEntry[];
  activeResumeId: string | null;
  createResume: (name: string) => void;
  switchResume: (id: string) => void;
  renameResume: (id: string, name: string) => void;
  deleteResume: (id: string) => void;
  duplicateResume: (id: string) => void;
}
