'use client';

import { useContext, useState } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';
import MoveButtons from '@/components/resumatic/move-buttons';

const SUGGESTED_TITLES = ['Languages', 'Volunteering', 'Publications', 'References', 'Awards', 'Interests'];

export default function CustomSectionsForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);
  const [newTitle, setNewTitle] = useState('');

  const addSection = (title: string) => {
    const trimmed = title.trim();
    if (!trimmed) return;
    dispatch({ type: 'ADD_CUSTOM_SECTION', payload: { title: trimmed } });
    setNewTitle('');
  };

  const removeSection = (id: string) => dispatch({ type: 'REMOVE_CUSTOM_SECTION', payload: { id } });
  const moveSection = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_CUSTOM_SECTION', payload: { id, direction } });
  const updateSectionTitle = (id: string, title: string) => dispatch({ type: 'UPDATE_CUSTOM_SECTION_TITLE', payload: { id, title } });

  const addItem = (sectionId: string) => dispatch({ type: 'ADD_CUSTOM_SECTION_ITEM', payload: { sectionId } });
  const removeItem = (sectionId: string, itemId: string) => dispatch({ type: 'REMOVE_CUSTOM_SECTION_ITEM', payload: { sectionId, itemId } });
  const moveItem = (sectionId: string, itemId: string, direction: 'up' | 'down') =>
    dispatch({ type: 'MOVE_CUSTOM_SECTION_ITEM', payload: { sectionId, itemId, direction } });
  const updateItem = (sectionId: string, itemId: string, data: Partial<{ heading: string; subheading: string; date: string; description: string }>) =>
    dispatch({ type: 'UPDATE_CUSTOM_SECTION_ITEM', payload: { sectionId, itemId, data } });

  return (
    <div className="space-y-6 p-1">
      <p className="text-sm text-muted-foreground">
        Add extra sections your resume needs — Languages, Volunteering, Publications, References, or anything else.
      </p>

      {resumeData.customSections.map((section, sectionIndex) => (
        <Card key={section.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4 gap-2">
            <div className="flex items-center gap-1 flex-1">
              <MoveButtons
                onMoveUp={() => moveSection(section.id, 'up')}
                onMoveDown={() => moveSection(section.id, 'down')}
                isFirst={sectionIndex === 0}
                isLast={sectionIndex === resumeData.customSections.length - 1}
              />
              <Input
                value={section.title}
                onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                className="font-semibold h-8"
                aria-label="Section title"
              />
            </div>
            <Button variant="ghost" size="icon" onClick={() => removeSection(section.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive shrink-0">
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            {section.items.map((item, itemIndex) => (
              <Card key={item.id} className="bg-background">
                <CardHeader className="flex flex-row items-center justify-between py-2 px-3">
                  <div className="flex items-center gap-1">
                    <MoveButtons
                      onMoveUp={() => moveItem(section.id, item.id, 'up')}
                      onMoveDown={() => moveItem(section.id, item.id, 'down')}
                      isFirst={itemIndex === 0}
                      isLast={itemIndex === section.items.length - 1}
                    />
                    <h4 className="text-sm font-medium text-muted-foreground">Entry #{itemIndex + 1}</h4>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(section.id, item.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive h-7 w-7">
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-3 p-3 pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label htmlFor={`heading-${item.id}`}>Title</Label>
                      <Input
                        id={`heading-${item.id}`}
                        value={item.heading}
                        onChange={(e) => updateItem(section.id, item.id, { heading: e.target.value })}
                        placeholder="e.g. Spanish, Red Cross Volunteer"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor={`subheading-${item.id}`}>Subtitle</Label>
                      <Input
                        id={`subheading-${item.id}`}
                        value={item.subheading}
                        onChange={(e) => updateItem(section.id, item.id, { subheading: e.target.value })}
                        placeholder="e.g. Fluent, American Red Cross"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor={`date-${item.id}`}>Date (optional)</Label>
                    <Input
                      id={`date-${item.id}`}
                      value={item.date}
                      onChange={(e) => updateItem(section.id, item.id, { date: e.target.value })}
                      placeholder="2023 - Present"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor={`description-${item.id}`}>Description (optional)</Label>
                    <Textarea
                      id={`description-${item.id}`}
                      value={item.description}
                      onChange={(e) => updateItem(section.id, item.id, { description: e.target.value })}
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
            <Button onClick={() => addItem(section.id)} variant="outline" size="sm" className="w-full">
              <PlusCircle className="mr-2 h-3.5 w-3.5" /> Add Entry
            </Button>
          </CardContent>
        </Card>
      ))}

      <Card>
        <CardContent className="p-4 space-y-3">
          <Label htmlFor="new-section-title">New section title</Label>
          <div className="flex gap-2">
            <Input
              id="new-section-title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Languages"
              onKeyDown={(e) => e.key === 'Enter' && addSection(newTitle)}
            />
            <Button onClick={() => addSection(newTitle)} disabled={!newTitle.trim()}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Section
            </Button>
          </div>
          <div className="flex flex-wrap gap-2 pt-1">
            {SUGGESTED_TITLES.map((title) => (
              <Button key={title} variant="secondary" size="sm" onClick={() => addSection(title)}>
                + {title}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
