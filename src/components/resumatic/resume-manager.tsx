'use client';

import { useContext, useState } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from '@/components/ui/alert-dialog';
import { FileStack, Check, Pencil, Copy, Trash2, PlusCircle } from 'lucide-react';

type DialogMode = { kind: 'rename'; id: string; currentName: string } | { kind: 'create' } | null;

export default function ResumeManager() {
  const { resumeList, activeResumeId, switchResume, createResume, renameResume, deleteResume, duplicateResume } = useContext(ResumeContext);
  const [dialog, setDialog] = useState<DialogMode>(null);
  const [inputValue, setInputValue] = useState('');
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);

  const activeResume = resumeList.find((r) => r.id === activeResumeId);

  const openRename = (id: string, currentName: string) => {
    setDialog({ kind: 'rename', id, currentName });
    setInputValue(currentName);
  };

  const openCreate = () => {
    setDialog({ kind: 'create' });
    setInputValue('');
  };

  const handleDialogSave = () => {
    if (!dialog) return;
    if (dialog.kind === 'rename') {
      renameResume(dialog.id, inputValue);
    } else {
      createResume(inputValue || 'Untitled Resume');
    }
    setDialog(null);
  };

  const deleteTarget = resumeList.find((r) => r.id === deleteTargetId);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="max-w-[180px]">
            <FileStack className="mr-2 h-4 w-4 shrink-0" />
            <span className="truncate">{activeResume?.name ?? 'My Resumes'}</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-72">
          <DropdownMenuLabel>My Resumes</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {resumeList.map((resume) => (
            <DropdownMenuItem
              key={resume.id}
              onSelect={(e) => {
                e.preventDefault();
                switchResume(resume.id);
              }}
              className="flex items-center justify-between gap-2"
            >
              <span className="flex items-center gap-2 min-w-0 flex-1">
                {resume.id === activeResumeId ? <Check className="h-4 w-4 shrink-0 text-primary" /> : <span className="w-4 shrink-0" />}
                <span className="truncate">{resume.name}</span>
              </span>
              <span className="flex items-center gap-0.5 shrink-0">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    openRename(resume.id, resume.name);
                  }}
                  aria-label={`Rename ${resume.name}`}
                >
                  <Pencil className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={(e) => {
                    e.stopPropagation();
                    duplicateResume(resume.id);
                  }}
                  aria-label={`Duplicate ${resume.name}`}
                >
                  <Copy className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-destructive hover:text-destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setDeleteTargetId(resume.id);
                  }}
                  aria-label={`Delete ${resume.name}`}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </span>
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={(e) => { e.preventDefault(); openCreate(); }}>
            <PlusCircle className="mr-2 h-4 w-4" /> New Resume
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={dialog !== null} onOpenChange={(open) => !open && setDialog(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{dialog?.kind === 'rename' ? 'Rename Resume' : 'New Resume'}</DialogTitle>
          </DialogHeader>
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g. Software Engineer — Google"
            onKeyDown={(e) => e.key === 'Enter' && handleDialogSave()}
            autoFocus
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialog(null)}>Cancel</Button>
            <Button onClick={handleDialogSave}>{dialog?.kind === 'rename' ? 'Save' : 'Create'}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={deleteTargetId !== null} onOpenChange={(open) => !open && setDeleteTargetId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deleteTarget?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes this resume from your browser. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              onClick={() => {
                if (deleteTargetId) deleteResume(deleteTargetId);
                setDeleteTargetId(null);
              }}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
