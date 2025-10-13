'use client';

import { useContext } from 'react';
import { useTheme } from 'next-themes';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Moon, Sun } from 'lucide-react';
import { ResumeContext } from '@/contexts/resume-context';

const fontOptions = [
  { value: 'Inter', label: 'Inter' },
  { value: 'Roboto', label: 'Roboto' },
  { value: 'Lato', label: 'Lato' },
  { value: 'Open Sans', label: 'Open Sans' },
  { value: 'Merriweather', label: 'Merriweather' },
  { value: 'PT Sans', label: 'PT Sans' },
];

const colorOptions = [
  { value: 'hsl(221, 68%, 32%)', label: 'Default Blue', className: 'bg-blue-800' },
  { value: 'hsl(142, 71%, 45%)', label: 'Emerald', className: 'bg-emerald-600' },
  { value: 'hsl(262, 83%, 58%)', label: 'Indigo', className: 'bg-indigo-600' },
  { value: 'hsl(347, 90%, 55%)', label: 'Rose', className: 'bg-rose-600' },
  { value: 'hsl(24, 98%, 53%)', label: 'Orange', className: 'bg-orange-600' },
];

export default function ThemeForm() {
  const { setTheme, theme } = useTheme();
  const { resumeData, dispatch } = useContext(ResumeContext);
  const { styles } = resumeData;

  const handleFontChange = (value: string) => {
    dispatch({ type: 'UPDATE_STYLES', payload: { fontFamily: value } });
  };

  const handleColorChange = (value: string) => {
    dispatch({ type: 'UPDATE_STYLES', payload: { accentColor: value } });
  };

  return (
    <div className="space-y-8 p-1">
      <div className="space-y-2">
        <Label>App Theme</Label>
        <div className="flex gap-2">
          <Button
            variant={theme === 'light' ? 'default' : 'outline'}
            onClick={() => setTheme('light')}
          >
            <Sun className="mr-2 h-4 w-4" /> Light
          </Button>
          <Button
            variant={theme === 'dark' ? 'default' : 'outline'}
            onClick={() => setTheme('dark')}
          >
            <Moon className="mr-2 h-4 w-4" /> Dark
          </Button>
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="font-family">Resume Font Family</Label>
        <Select value={styles.fontFamily} onValueChange={handleFontChange}>
          <SelectTrigger id="font-family">
            <SelectValue placeholder="Select a font" />
          </SelectTrigger>
          <SelectContent>
            {fontOptions.map((font) => (
              <SelectItem key={font.value} value={font.value} style={{fontFamily: font.value}}>
                {font.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label>Resume Accent Color</Label>
        <div className="flex flex-wrap gap-2">
          {colorOptions.map((color) => (
            <Button
              key={color.value}
              variant={styles.accentColor === color.value ? 'default' : 'outline'}
              size="icon"
              title={color.label}
              onClick={() => handleColorChange(color.value)}
            >
              <div className={`h-6 w-6 rounded-full ${color.className}`} />
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
