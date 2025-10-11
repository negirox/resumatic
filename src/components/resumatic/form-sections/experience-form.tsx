'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';

export default function ExperienceForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);

  const addExperience = () => dispatch({ type: 'ADD_EXPERIENCE' });
  
  const removeExperience = (id: string) => dispatch({ type: 'REMOVE_EXPERIENCE', payload: { id } });

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      payload: { id, data: { [e.target.name]: e.target.value } },
    });
  };

  return (
    <div className="space-y-6 p-1">
      {resumeData.experience.map((exp, index) => (
        <Card key={exp.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <h3 className="font-semibold">Experience #{index + 1}</h3>
            <Button variant="ghost" size="icon" onClick={() => removeExperience(exp.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`company-${exp.id}`}>Company</Label>
                    <Input id={`company-${exp.id}`} name="company" value={exp.company} onChange={(e) => handleChange(exp.id, e)} placeholder="Tech Corp" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`position-${exp.id}`}>Position</Label>
                    <Input id={`position-${exp.id}`} name="position" value={exp.position} onChange={(e) => handleChange(exp.id, e)} placeholder="Frontend Developer" />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`startDate-${exp.id}`}>Start Date</Label>
                    <Input id={`startDate-${exp.id}`} name="startDate" type="month" value={exp.startDate} onChange={(e) => handleChange(exp.id, e)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`endDate-${exp.id}`}>End Date</Label>
                    <Input id={`endDate-${exp.id}`} name="endDate" type="month" value={exp.endDate} onChange={(e) => handleChange(exp.id, e)} placeholder="Present" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor={`description-${exp.id}`}>Description</Label>
                <Textarea id={`description-${exp.id}`} name="description" value={exp.description} onChange={(e) => handleChange(exp.id, e)} placeholder="- Developed and maintained..." rows={4}/>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={addExperience} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Experience
      </Button>
    </div>
  );
}
