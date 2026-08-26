'use client';

import { useContext, useState } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2, Sparkles, Loader2 } from 'lucide-react';
import MoveButtons from '@/components/resumatic/move-buttons';
import BulletListEditor from '@/components/resumatic/bullet-list-editor';
import { useToast } from '@/hooks/use-toast';
import { improveBullets } from '@/app/ai-actions';

export default function ExperienceForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);
  const { toast } = useToast();
  const [improvingId, setImprovingId] = useState<string | null>(null);

  const addExperience = () => dispatch({ type: 'ADD_EXPERIENCE' });

  const removeExperience = (id: string) => dispatch({ type: 'REMOVE_EXPERIENCE', payload: { id } });

  const moveExperience = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_EXPERIENCE', payload: { id, direction } });

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_EXPERIENCE',
      payload: { id, data: { [e.target.name]: e.target.value } },
    });
  };

  const handleDescriptionChange = (id: string, description: string) => {
    dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id, data: { description } } });
  };

  const handleImproveWithAi = async (id: string, position: string, company: string, description: string) => {
    setImprovingId(id);
    try {
      const result = await improveBullets({ position, company, description });
      if (result.success) {
        dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id, data: { description: result.data } } });
        toast({ title: 'Bullet points updated', description: 'You can press Ctrl+Z / the Undo button if you preferred the original.' });
      } else {
        toast({ title: 'AI suggestion failed', description: result.error, variant: 'destructive' });
      }
    } catch (e) {
      toast({ title: 'AI suggestion failed', description: 'Something went wrong. Please try again.', variant: 'destructive' });
    } finally {
      setImprovingId(null);
    }
  };

  return (
    <div className="space-y-6 p-1">
      {resumeData.experience.map((exp, index) => (
        <Card key={exp.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <div className="flex items-center gap-1">
              <MoveButtons
                onMoveUp={() => moveExperience(exp.id, 'up')}
                onMoveDown={() => moveExperience(exp.id, 'down')}
                isFirst={index === 0}
                isLast={index === resumeData.experience.length - 1}
              />
              <h3 className="font-semibold">Experience #{index + 1}</h3>
            </div>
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
                <div className="flex items-center justify-between">
                  <Label>Description</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => handleImproveWithAi(exp.id, exp.position, exp.company, exp.description)}
                    disabled={improvingId === exp.id}
                    className="text-primary hover:text-primary"
                  >
                    {improvingId === exp.id ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Sparkles className="mr-1.5 h-3.5 w-3.5" />}
                    Improve with AI
                  </Button>
                </div>
                <BulletListEditor
                  value={exp.description}
                  onChange={(description) => handleDescriptionChange(exp.id, description)}
                  placeholder="Developed and maintained..."
                />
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
