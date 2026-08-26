'use client';

import type { ReactNode } from 'react';
import { createContext, useReducer, useEffect, useState, useCallback, useRef } from 'react';
import type { Action, ResumeContextProps, ResumeListEntry, ResumeState } from '@/lib/types';
import { initialResumeData } from '@/lib/initial-resume-data';

const RESUMES_INDEX_KEY = 'resumatic_resumes_index';
const ACTIVE_RESUME_KEY = 'resumatic_active_resume_id';
const LEGACY_STATE_KEY = 'resumatic_state';
const resumeStorageKey = (id: string) => `resumatic_resume_${id}`;

const HISTORY_LIMIT = 50;
// Rapid-fire edits to the same field (e.g. every keystroke) within this window
// collapse into a single undo step, instead of one step per keystroke.
const GROUP_WINDOW_MS = 800;

const initialState: ResumeState = {
  resumeData: initialResumeData,
  template: 'modern',
};

function normalizeResumeData(resumeData: any) {
  // Defensive migration for state saved before styles/customSections existed.
  if (!resumeData.styles) {
    resumeData.styles = initialResumeData.styles;
  }
  if (!resumeData.customSections) {
    resumeData.customSections = [];
  }
  return resumeData;
}

function moveItem<T extends { id: string }>(items: T[], id: string, direction: 'up' | 'down'): T[] {
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return items;
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= items.length) return items;
  const next = [...items];
  [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
  return next;
}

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
    case 'MOVE_EDUCATION':
      return { ...state, resumeData: { ...state.resumeData, education: moveItem(state.resumeData.education, action.payload.id, action.payload.direction) } };

    case 'ADD_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: [...state.resumeData.experience, { id: crypto.randomUUID(), company: '', position: '', startDate: '', endDate: '', description: '' }] } };
    case 'REMOVE_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: state.resumeData.experience.filter(exp => exp.id !== action.payload.id) } };
    case 'UPDATE_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: state.resumeData.experience.map(exp => exp.id === action.payload.id ? { ...exp, ...action.payload.data } : exp) } };
    case 'MOVE_EXPERIENCE':
      return { ...state, resumeData: { ...state.resumeData, experience: moveItem(state.resumeData.experience, action.payload.id, action.payload.direction) } };

    case 'ADD_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: [...state.resumeData.skills, { id: crypto.randomUUID(), name: '', level: 'Intermediate' }] } };
    case 'REMOVE_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: state.resumeData.skills.filter(skill => skill.id !== action.payload.id) } };
    case 'UPDATE_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: state.resumeData.skills.map(skill => skill.id === action.payload.id ? { ...skill, ...action.payload.data } : skill) } };
    case 'MOVE_SKILL':
      return { ...state, resumeData: { ...state.resumeData, skills: moveItem(state.resumeData.skills, action.payload.id, action.payload.direction) } };

    case 'ADD_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: [...state.resumeData.projects, { id: crypto.randomUUID(), name: '', description: '', url: '' }] } };
    case 'REMOVE_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: state.resumeData.projects.filter(proj => proj.id !== action.payload.id) } };
    case 'UPDATE_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: state.resumeData.projects.map(proj => proj.id === action.payload.id ? { ...proj, ...action.payload.data } : proj) } };
    case 'MOVE_PROJECT':
      return { ...state, resumeData: { ...state.resumeData, projects: moveItem(state.resumeData.projects, action.payload.id, action.payload.direction) } };

    case 'ADD_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: [...state.resumeData.certifications, { id: crypto.randomUUID(), name: '', issuer: '', date: '' }] } };
    case 'REMOVE_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: state.resumeData.certifications.filter(cert => cert.id !== action.payload.id) } };
    case 'UPDATE_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: state.resumeData.certifications.map(cert => cert.id === action.payload.id ? { ...cert, ...action.payload.data } : cert) } };
    case 'MOVE_CERTIFICATION':
      return { ...state, resumeData: { ...state.resumeData, certifications: moveItem(state.resumeData.certifications, action.payload.id, action.payload.direction) } };

    case 'ADD_CUSTOM_SECTION':
      return { ...state, resumeData: { ...state.resumeData, customSections: [...state.resumeData.customSections, { id: crypto.randomUUID(), title: action.payload.title, items: [] }] } };
    case 'REMOVE_CUSTOM_SECTION':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.filter(s => s.id !== action.payload.id) } };
    case 'UPDATE_CUSTOM_SECTION_TITLE':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.map(s => s.id === action.payload.id ? { ...s, title: action.payload.title } : s) } };
    case 'MOVE_CUSTOM_SECTION':
      return { ...state, resumeData: { ...state.resumeData, customSections: moveItem(state.resumeData.customSections, action.payload.id, action.payload.direction) } };
    case 'ADD_CUSTOM_SECTION_ITEM':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.map(s => s.id === action.payload.sectionId ? { ...s, items: [...s.items, { id: crypto.randomUUID(), heading: '', subheading: '', date: '', description: '' }] } : s) } };
    case 'REMOVE_CUSTOM_SECTION_ITEM':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.map(s => s.id === action.payload.sectionId ? { ...s, items: s.items.filter(i => i.id !== action.payload.itemId) } : s) } };
    case 'UPDATE_CUSTOM_SECTION_ITEM':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.map(s => s.id === action.payload.sectionId ? { ...s, items: s.items.map(i => i.id === action.payload.itemId ? { ...i, ...action.payload.data } : i) } : s) } };
    case 'MOVE_CUSTOM_SECTION_ITEM':
      return { ...state, resumeData: { ...state.resumeData, customSections: state.resumeData.customSections.map(s => s.id === action.payload.sectionId ? { ...s, items: moveItem(s.items, action.payload.itemId, action.payload.direction) } : s) } };

    case 'UPDATE_STYLES':
      return { ...state, resumeData: { ...state.resumeData, styles: { ...state.resumeData.styles, ...action.payload } } };
    default:
      return state;
  }
}

/** A key identifying "the same edit" for undo-grouping purposes — e.g. typing into the same field, or repeatedly moving the same item. */
function groupKeyFor(action: Action): string {
  const payload: any = (action as any).payload;
  const id = payload && typeof payload === 'object' && 'id' in payload ? payload.id : '';
  return `${action.type}:${id}`;
}

interface HistoryState {
  past: ResumeState[];
  present: ResumeState;
  future: ResumeState[];
}

function useHistoryReducer(reducer: typeof resumeReducer, initial: ResumeState) {
  const [history, setHistory] = useState<HistoryState>({ past: [], present: initial, future: [] });
  const lastGroupRef = useRef<{ key: string; time: number } | null>(null);

  const dispatch = useCallback((action: Action) => {
    setHistory((current) => {
      const nextPresent = reducer(current.present, action);
      if (nextPresent === current.present) return current;

      // Loading a whole new resume (initial load, resume switch, JSON import) — start a fresh history.
      if (action.type === 'SET_STATE') {
        lastGroupRef.current = null;
        return { past: [], present: nextPresent, future: [] };
      }

      const key = groupKeyFor(action);
      const now = Date.now();
      const last = lastGroupRef.current;
      const shouldGroup = !!last && last.key === key && now - last.time < GROUP_WINDOW_MS;
      lastGroupRef.current = { key, time: now };

      if (shouldGroup) {
        return { ...current, present: nextPresent };
      }

      const past = [...current.past, current.present].slice(-HISTORY_LIMIT);
      return { past, present: nextPresent, future: [] };
    });
  }, [reducer]);

  const undo = useCallback(() => {
    lastGroupRef.current = null;
    setHistory((current) => {
      if (current.past.length === 0) return current;
      const previous = current.past[current.past.length - 1];
      return { past: current.past.slice(0, -1), present: previous, future: [current.present, ...current.future] };
    });
  }, []);

  const redo = useCallback(() => {
    lastGroupRef.current = null;
    setHistory((current) => {
      if (current.future.length === 0) return current;
      const next = current.future[0];
      return { past: [...current.past, current.present], present: next, future: current.future.slice(1) };
    });
  }, []);

  return {
    state: history.present,
    dispatch,
    undo,
    redo,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}

export const ResumeContext = createContext<ResumeContextProps>(null!);

export function ResumeProvider({ children }: { children: ReactNode }) {
  const { state, dispatch, undo, redo, canUndo, canRedo } = useHistoryReducer(resumeReducer, initialState);
  const [resumeList, setResumeList] = useState<ResumeListEntry[]>([]);
  const [activeResumeId, setActiveResumeId] = useState<string | null>(null);
  const hasLoadedRef = useRef(false);

  // One-time load on mount: read the saved resume list, or migrate the old
  // single-blob storage format into the new multi-resume format.
  useEffect(() => {
    try {
      const indexRaw = localStorage.getItem(RESUMES_INDEX_KEY);
      if (indexRaw) {
        const list: ResumeListEntry[] = JSON.parse(indexRaw);
        const savedActiveId = localStorage.getItem(ACTIVE_RESUME_KEY);
        const activeId = (savedActiveId && list.some(r => r.id === savedActiveId)) ? savedActiveId : list[0]?.id ?? null;

        setResumeList(list);
        setActiveResumeId(activeId);

        if (activeId) {
          const savedState = localStorage.getItem(resumeStorageKey(activeId));
          if (savedState) {
            const parsed = JSON.parse(savedState);
            parsed.resumeData = normalizeResumeData(parsed.resumeData);
            dispatch({ type: 'SET_STATE', payload: parsed });
          }
        }
        hasLoadedRef.current = true;
        return;
      }

      // Migration: pre-multi-resume installs stored one blob under a fixed key.
      const legacy = localStorage.getItem(LEGACY_STATE_KEY);
      const id = crypto.randomUUID();
      const stateToLoad: ResumeState = legacy
        ? { ...JSON.parse(legacy), resumeData: normalizeResumeData(JSON.parse(legacy).resumeData) }
        : initialState;
      const entry: ResumeListEntry = { id, name: 'My Resume', updatedAt: Date.now() };

      localStorage.setItem(resumeStorageKey(id), JSON.stringify(stateToLoad));
      localStorage.setItem(RESUMES_INDEX_KEY, JSON.stringify([entry]));
      localStorage.setItem(ACTIVE_RESUME_KEY, id);
      localStorage.removeItem(LEGACY_STATE_KEY);

      setResumeList([entry]);
      setActiveResumeId(id);
      dispatch({ type: 'SET_STATE', payload: stateToLoad });
    } catch (e) {
      console.error('Failed to load saved resumes:', e);
    } finally {
      hasLoadedRef.current = true;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist the active resume's data whenever it changes, and bump its updatedAt.
  useEffect(() => {
    if (!hasLoadedRef.current || !activeResumeId) return;
    try {
      localStorage.setItem(resumeStorageKey(activeResumeId), JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save resume:', e);
    }
    setResumeList((list) => list.map(r => r.id === activeResumeId ? { ...r, updatedAt: Date.now() } : r));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, activeResumeId]);

  // Persist the resume index/list whenever it changes.
  useEffect(() => {
    if (!hasLoadedRef.current || resumeList.length === 0) return;
    try {
      localStorage.setItem(RESUMES_INDEX_KEY, JSON.stringify(resumeList));
    } catch (e) {
      console.error('Failed to save resume list:', e);
    }
  }, [resumeList]);

  useEffect(() => {
    if (!hasLoadedRef.current || !activeResumeId) return;
    try {
      localStorage.setItem(ACTIVE_RESUME_KEY, activeResumeId);
    } catch (e) {
      console.error('Failed to save active resume id:', e);
    }
  }, [activeResumeId]);

  const createResume = useCallback((name: string) => {
    const id = crypto.randomUUID();
    const entry: ResumeListEntry = { id, name: name.trim() || 'Untitled Resume', updatedAt: Date.now() };
    const freshState: ResumeState = { resumeData: { ...initialResumeData, customSections: [] }, template: 'modern' };
    try {
      localStorage.setItem(resumeStorageKey(id), JSON.stringify(freshState));
    } catch (e) {
      console.error('Failed to create resume:', e);
    }
    setResumeList((list) => [...list, entry]);
    setActiveResumeId(id);
    dispatch({ type: 'SET_STATE', payload: freshState });
  }, [dispatch]);

  const switchResume = useCallback((id: string) => {
    try {
      const savedState = localStorage.getItem(resumeStorageKey(id));
      if (!savedState) return;
      const parsed = JSON.parse(savedState);
      parsed.resumeData = normalizeResumeData(parsed.resumeData);
      setActiveResumeId(id);
      dispatch({ type: 'SET_STATE', payload: parsed });
    } catch (e) {
      console.error('Failed to switch resume:', e);
    }
  }, [dispatch]);

  const renameResume = useCallback((id: string, name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setResumeList((list) => list.map(r => r.id === id ? { ...r, name: trimmed } : r));
  }, []);

  const duplicateResume = useCallback((id: string) => {
    try {
      const source = resumeList.find(r => r.id === id);
      const savedState = localStorage.getItem(resumeStorageKey(id));
      if (!source || !savedState) return;
      const newId = crypto.randomUUID();
      const entry: ResumeListEntry = { id: newId, name: `${source.name} (Copy)`, updatedAt: Date.now() };
      localStorage.setItem(resumeStorageKey(newId), savedState);
      setResumeList((list) => [...list, entry]);
      setActiveResumeId(newId);
      const parsed = JSON.parse(savedState);
      parsed.resumeData = normalizeResumeData(parsed.resumeData);
      dispatch({ type: 'SET_STATE', payload: parsed });
    } catch (e) {
      console.error('Failed to duplicate resume:', e);
    }
  }, [resumeList, dispatch]);

  const deleteResume = useCallback((id: string) => {
    const remaining = resumeList.filter(r => r.id !== id);
    try {
      localStorage.removeItem(resumeStorageKey(id));
    } catch (e) {
      console.error('Failed to delete resume:', e);
    }

    if (activeResumeId !== id) {
      setResumeList(remaining);
      return;
    }

    if (remaining.length > 0) {
      setResumeList(remaining);
      switchResume(remaining[0].id);
      return;
    }

    // Deleted the last resume — create a fresh default one so the app never has zero resumes.
    const newId = crypto.randomUUID();
    const entry: ResumeListEntry = { id: newId, name: 'My Resume', updatedAt: Date.now() };
    const freshState: ResumeState = { resumeData: { ...initialResumeData, customSections: [] }, template: 'modern' };
    try {
      localStorage.setItem(resumeStorageKey(newId), JSON.stringify(freshState));
    } catch (e) {
      console.error('Failed to create replacement resume:', e);
    }
    setResumeList([entry]);
    setActiveResumeId(newId);
    dispatch({ type: 'SET_STATE', payload: freshState });
  }, [resumeList, activeResumeId, switchResume, dispatch]);

  return (
    <ResumeContext.Provider
      value={{
        ...state,
        dispatch,
        undo,
        redo,
        canUndo,
        canRedo,
        resumeList,
        activeResumeId,
        createResume,
        switchResume,
        renameResume,
        deleteResume,
        duplicateResume,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}
