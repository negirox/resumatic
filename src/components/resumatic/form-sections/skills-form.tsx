'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';
import type { Skill } from '@/lib/types';
import MoveButtons from '@/components/resumatic/move-buttons';

export default function SkillsForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);

  const addSkill = () => dispatch({ type: 'ADD_SKILL' });

  const removeSkill = (id: string) => dispatch({ type: 'REMOVE_SKILL', payload: { id } });

  const moveSkill = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_SKILL', payload: { id, direction } });

  const handleNameChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_SKILL',
      payload: { id, data: { name: e.target.value } },
    });
  };

  const handleLevelChange = (id: string, value: Skill['level']) => {
    dispatch({
      type: 'UPDATE_SKILL',
      payload: { id, data: { level: value } },
    });
  };

  return (
    <div className="space-y-4 p-1">
      <Card className="bg-muted/50">
        <CardContent className="p-4">
            <div className="flex flex-wrap gap-4">
                {resumeData.skills.map((skill, index) => (
                    <div key={skill.id} className="flex flex-grow items-center gap-1 min-w-[300px]">
                        <MoveButtons
                          onMoveUp={() => moveSkill(skill.id, 'up')}
                          onMoveDown={() => moveSkill(skill.id, 'down')}
                          isFirst={index === 0}
                          isLast={index === resumeData.skills.length - 1}
                        />
                        <Input name="name" value={skill.name} onChange={(e) => handleNameChange(skill.id, e)} placeholder="e.g. JavaScript" className="flex-1" />
                        <Select value={skill.level} onValueChange={(value: Skill['level']) => handleLevelChange(skill.id, value)}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Level" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Beginner">Beginner</SelectItem>
                                <SelectItem value="Intermediate">Intermediate</SelectItem>
                                <SelectItem value="Advanced">Advanced</SelectItem>
                                <SelectItem value="Expert">Expert</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="ghost" size="icon" onClick={() => removeSkill(skill.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive shrink-0">
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
            </div>
        </CardContent>
      </Card>
      <Button onClick={addSkill} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Skill
      </Button>
    </div>
  );
}
