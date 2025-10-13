'use client';

import type { ReactNode } from 'react';
import { createContext, useReducer, useEffect } from 'react';
import type { ResumeContextProps, ResumeState, Action } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-resume-data';

const initialState: ResumeState = {
  resumeData: initialResumeData,
  template: 'modern',
};

function resumeReducer(state: ResumeState, action: Action): ResumeState {
  switch (action.type) {
    case 'SET_STATE':
      return { ...state, ...action.payload };
    case 'SET_TEMPLATE':
      return { ...state, template: action.payload };
    case 'UPDATE_PERSONAL_INFO':
      return { ...state, resumeData: { ...state.resumeData, personalInfo: { ...state.resumeData.personalInfo, ...action.payload } } };
    case 'ADD_EDUCATION':
      return { ...state, resumeData: { ...state.resumeData, education: [...state.resumeData.education, { id: crypto.randomUUID(), institution: '', degree: '', fieldOfStudy: '', startDate: '', endDate: '' }] } };
    case 'REMOVE_EDUCATION':
      return { ...state, resumeData: { ...state.resumeData, education: state.resumeData.education.filter(edu => edu.id !== action.payload.id) } };
    case 'UPDATE_EDUCATION':
      return { ...state, resumeData: { ...state.resumeData, education: state.resumeData.education.map(edu => edu.id === action.payload.id ? { ...edu, ...action.payload.data } : edu) } };
    case 'ADD_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: [...state.resumeData.experience, { id: crypto.randomUUID(), company: '', position: '', startDate: '', endDate: '', description: '' }] } };
    case 'REMOVE_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: state.resumeData.experience.filter(exp => exp.id !== action.payload.id) } };
    case 'UPDATE_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: state.resumeData.experience.map(exp => exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp) } };
    case 'ADD_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: [...state.resumeData.skills, { id: crypto.randomUUID(), name: '', level: 'Intermediate' }] } };
    case 'REMOVE_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: state.resumeData.skills.filter(skill => skill.id !== action.payload.id) } };
    case 'UPDATE_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: state.resumeData.skills.map(skill => skill.id === action.payload.id ? { ...skill, ...action.payload.data } : skill) } };
    case 'ADD_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: [...state.resumeData.projects, { id: crypto.randomUUID(), name: '', description: '', url: '' }] } };
    case 'REMOVE_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: state.resumeData.projects.filter(proj => proj.id !== action.payload.id) } };
    case 'UPDATE_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: state.resumeData.projects.map(proj => proj.id === action.payload.id ? { ...proj, ...action.payload.data } : proj) } };
    case 'ADD_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: [...state.resumeData.certifications, { id: crypto.randomUUID(), name: '', issuer: '', date: '' }] } };
    case 'REMOVE_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: state.resumeData.certifications.filter(cert => cert.id !== action.payload.id) } };
    case 'UPDATE_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: state.resumeData.certifications.map(cert => cert.id === action.payload.id ? { ...cert, ...action.payload.data } : cert) } };
    case 'UPDATE_STYLES':
        return { ...state, resumeData: { ...state.resumeData, styles: { ...state.resumeData.styles, ...action.payload } } };
    default:
      return state;
  }
}

export const ResumeContext = createContext<ResumeContextProps>(null!);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(resumeReducer, initialState);

  useEffect(() => {
    const savedState = localStorage.getItem('resumatic_state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        // Ensure styles object exists
        if (!parsedState.resumeData.styles) {
            parsedState.resumeData.styles = initialResumeData.styles;
        }
        dispatch({ type: 'SET_STATE', payload: parsedState });
      } catch (e) {
        console.error("Failed to parse saved state:", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('resumatic_state', JSON.stringify(state));
  }, [state]);

  return (
    <ResumeContext.Provider value={{ ...state, dispatch }}>
      {children}
    </ResumeContext.Provider>
  );
}
