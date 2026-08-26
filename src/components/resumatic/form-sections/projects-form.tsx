'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';
import MoveButtons from '@/components/resumatic/move-buttons';

export default function ProjectsForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);

  const addProject = () => dispatch({ type: 'ADD_PROJECT' });

  const removeProject = (id: string) => dispatch({ type: 'REMOVE_PROJECT', payload: { id } });

  const moveProject = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_PROJECT', payload: { id, direction } });

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    dispatch({
      type: 'UPDATE_PROJECT',
      payload: { id, data: { [e.target.name]: e.target.value } },
    });
  };

  return (
    <div className="space-y-6 p-1">
      {resumeData.projects.map((proj, index) => (
        <Card key={proj.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <div className="flex items-center gap-1">
              <MoveButtons
                onMoveUp={() => moveProject(proj.id, 'up')}
                onMoveDown={() => moveProject(proj.id, 'down')}
                isFirst={index === 0}
                isLast={index === resumeData.projects.length - 1}
              />
              <h3 className="font-semibold">Project #{index + 1}</h3>
            </div>
            <Button variant="ghost" size="icon" onClick={() => removeProject(proj.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`name-${proj.id}`}>Project Name</Label>
                    <Input id={`name-${proj.id}`} name="name" value={proj.name} onChange={(e) => handleChange(proj.id, e)} placeholder="Portfolio Website" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`url-${proj.id}`}>URL</Label>
                    <Input id={`url-${proj.id}`} name="url" value={proj.url} onChange={(e) => handleChange(proj.id, e)} placeholder="example.com" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor={`description-${proj.id}`}>Description</Label>
                <Textarea id={`description-${proj.id}`} name="description" value={proj.description} onChange={(e) => handleChange(proj.id, e)} placeholder="- A personal portfolio..." rows={3}/>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={addProject} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Project
      </Button>
    </div>
  );
}
