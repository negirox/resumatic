'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';
import MoveButtons from '@/components/resumatic/move-buttons';

export default function EducationForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);

  const addEducation = () => dispatch({ type: 'ADD_EDUCATION' });

  const removeEducation = (id: string) => dispatch({ type: 'REMOVE_EDUCATION', payload: { id } });

  const moveEducation = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_EDUCATION', payload: { id, direction } });

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_EDUCATION',
      payload: { id, data: { [e.target.name]: e.target.value } },
    });
  };

  return (
    <div className="space-y-6 p-1">
      {resumeData.education.map((edu, index) => (
        <Card key={edu.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <div className="flex items-center gap-1">
              <MoveButtons
                onMoveUp={() => moveEducation(edu.id, 'up')}
                onMoveDown={() => moveEducation(edu.id, 'down')}
                isFirst={index === 0}
                isLast={index === resumeData.education.length - 1}
              />
              <h3 className="font-semibold">Education #{index + 1}</h3>
            </div>
            <Button variant="ghost" size="icon" onClick={() => removeEducation(edu.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            <div className="space-y-2">
              <Label htmlFor={`institution-${edu.id}`}>Institution</Label>
              <Input id={`institution-${edu.id}`} name="institution" value={edu.institution} onChange={(e) => handleChange(edu.id, e)} placeholder="State University" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`degree-${edu.id}`}>Degree</Label>
                    <Input id={`degree-${edu.id}`} name="degree" value={edu.degree} onChange={(e) => handleChange(edu.id, e)} placeholder="Bachelor of Science" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`fieldOfStudy-${edu.id}`}>Field of Study</Label>
                    <Input id={`fieldOfStudy-${edu.id}`} name="fieldOfStudy" value={edu.fieldOfStudy} onChange={(e) => handleChange(edu.id, e)} placeholder="Computer Science" />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`startDate-${edu.id}`}>Start Date</Label>
                    <Input id={`startDate-${edu.id}`} name="startDate" type="month" value={edu.startDate} onChange={(e) => handleChange(edu.id, e)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`endDate-${edu.id}`}>End Date</Label>
                    <Input id={`endDate-${edu.id}`} name="endDate" type="month" value={edu.endDate} onChange={(e) => handleChange(edu.id, e)} />
                </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={addEducation} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Education
      </Button>
    </div>
  );
}
