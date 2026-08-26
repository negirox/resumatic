'use client';

import { useContext, useState } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { suggestSummary } from '@/app/ai-actions';

export default function PersonalInfoForm() {
  const { resumeData, dispatch } = useContext(ResumeContext);
  const { personalInfo } = resumeData;
  const { toast } = useToast();
  const [isSuggesting, setIsSuggesting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    dispatch({
      type: 'UPDATE_PERSONAL_INFO',
      payload: { [e.target.name]: e.target.value },
    });
  };

  const handleSuggestSummary = async () => {
    setIsSuggesting(true);
    try {
      const result = await suggestSummary({
        name: personalInfo.name || 'the candidate',
        experience: resumeData.experience.map((exp) => ({ position: exp.position, company: exp.company })),
        skills: resumeData.skills.map((skill) => skill.name),
      });
      if (result.success) {
        dispatch({ type: 'UPDATE_PERSONAL_INFO', payload: { summary: result.data } });
        toast({ title: 'Summary updated', description: 'You can press Ctrl+Z / the Undo button if you preferred the original.' });
      } else {
        toast({ title: 'AI suggestion failed', description: result.error, variant: 'destructive' });
      }
    } catch (e) {
      toast({ title: 'AI suggestion failed', description: 'Something went wrong. Please try again.', variant: 'destructive' });
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <div className="space-y-6 p-1">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" value={personalInfo.name} onChange={handleChange} placeholder="Jane Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" value={personalInfo.email} onChange={handleChange} placeholder="jane.doe@example.com" />
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" value={personalInfo.phone} onChange={handleChange} placeholder="123-456-7890" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>
          <Input id="address" name="address" value={personalInfo.address} onChange={handleChange} placeholder="123 Main St, Anytown" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="website">Website/Portfolio</Label>
        <Input id="website" name="website" value={personalInfo.website} onChange={handleChange} placeholder="janedoe.com" />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="summary">Summary / Objective</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleSuggestSummary}
            disabled={isSuggesting}
            className="text-primary hover:text-primary"
          >
            {isSuggesting ? <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" /> : <Sparkles className="mr-1.5 h-3.5 w-3.5" />}
            Suggest with AI
          </Button>
        </div>
        <Textarea id="summary" name="summary" value={personalInfo.summary} onChange={handleChange} placeholder="A brief summary of your professional background..." rows={4} />
      </div>
    </div>
  );
}
