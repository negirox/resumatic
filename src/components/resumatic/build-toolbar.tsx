'use client';

import { useContext, useRef } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Undo2, Redo2, Upload, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ResumeManager from '@/components/resumatic/resume-manager';
import AtsCheckDialog from '@/components/resumatic/ats-check-dialog';
import { downloadResumeJson, parseResumeJsonFile } from '@/lib/json-export';

export default function BuildToolbar() {
  const { resumeData, template, dispatch, undo, redo, canUndo, canRedo, resumeList, activeResumeId } = useContext(ResumeContext);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const activeResumeName = resumeList.find((r) => r.id === activeResumeId)?.name ?? 'resume';

  const handleExportJson = () => {
    downloadResumeJson({ resumeData, template }, `${activeResumeName.toLowerCase().replace(/\s+/g, '-')}.json`);
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = ''; // allow re-selecting the same file later
    if (!file) return;
    try {
      const parsed = await parseResumeJsonFile(file);
      dispatch({ type: 'SET_STATE', payload: parsed });
      toast({ title: 'Resume imported', description: 'Your JSON file has been loaded into the current resume.' });
    } catch (e) {
      toast({
        title: 'Import failed',
        description: e instanceof Error ? e.message : 'Could not read that file.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4 p-2 rounded-lg border bg-card">
      <ResumeManager />

      <div className="h-6 w-px bg-border mx-1 hidden sm:block" />

      <Button variant="outline" size="icon" onClick={undo} disabled={!canUndo} aria-label="Undo">
        <Undo2 className="h-4 w-4" />
      </Button>
      <Button variant="outline" size="icon" onClick={redo} disabled={!canRedo} aria-label="Redo">
        <Redo2 className="h-4 w-4" />
      </Button>

      <div className="h-6 w-px bg-border mx-1 hidden sm:block" />

      <Button variant="outline" size="sm" onClick={handleImportClick}>
        <Upload className="mr-2 h-4 w-4" /> Import JSON
      </Button>
      <input ref={fileInputRef} type="file" accept="application/json" className="hidden" onChange={handleFileSelected} />
      <Button variant="outline" size="sm" onClick={handleExportJson}>
        <Download className="mr-2 h-4 w-4" /> Export JSON
      </Button>

      <div className="h-6 w-px bg-border mx-1 hidden sm:block" />

      <AtsCheckDialog />
    </div>
  );
}
