'use client';

import { useContext } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlusCircle, Trash2 } from 'lucide-react';
import MoveButtons from '@/components/resumatic/move-buttons';

export default function CertificationsForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);

  const addCertification = () => dispatch({ type: 'ADD_CERTIFICATION' });

  const removeCertification = (id: string) => dispatch({ type: 'REMOVE_CERTIFICATION', payload: { id } });

  const moveCertification = (id: string, direction: 'up' | 'down') => dispatch({ type: 'MOVE_CERTIFICATION', payload: { id, direction } });

  const handleChange = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
      type: 'UPDATE_CERTIFICATION',
      payload: { id, data: { [e.target.name]: e.target.value } },
    });
  };

  return (
    <div className="space-y-6 p-1">
      {resumeData.certifications.map((cert, index) => (
        <Card key={cert.id} className="bg-muted/50">
          <CardHeader className="flex flex-row items-center justify-between py-3 px-4">
            <div className="flex items-center gap-1">
              <MoveButtons
                onMoveUp={() => moveCertification(cert.id, 'up')}
                onMoveDown={() => moveCertification(cert.id, 'down')}
                isFirst={index === 0}
                isLast={index === resumeData.certifications.length - 1}
              />
              <h3 className="font-semibold">Certification #{index + 1}</h3>
            </div>
            <Button variant="ghost" size="icon" onClick={() => removeCertification(cert.id)} className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4 p-4">
            <div className="space-y-2">
              <Label htmlFor={`name-${cert.id}`}>Certification Name</Label>
              <Input id={`name-${cert.id}`} name="name" value={cert.name} onChange={(e) => handleChange(cert.id, e)} placeholder="Certified React Developer" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor={`issuer-${cert.id}`}>Issuer</Label>
                    <Input id={`issuer-${cert.id}`} name="issuer" value={cert.issuer} onChange={(e) => handleChange(cert.id, e)} placeholder="React University" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor={`date-${cert.id}`}>Date</Label>
                    <Input id={`date-${cert.id}`} name="date" type="month" value={cert.date} onChange={(e) => handleChange(cert.id, e)} />
                </div>
            </div>
          </CardContent>
        </Card>
      ))}
      <Button onClick={addCertification} variant="outline" className="w-full">
        <PlusCircle className="mr-2 h-4 w-4" /> Add Certification / Award
      </Button>
    </div>
  );
}
