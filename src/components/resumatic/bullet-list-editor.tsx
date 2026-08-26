'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlusCircle, X } from 'lucide-react';

/**
 * Edits a newline-joined description string as individual bullet-point rows,
 * instead of a raw textarea where the user has to manually type "- " per line.
 * The stored value stays a plain "\n"-joined string, so templates that already
 * do `description.split('\n')` keep working unchanged.
 */
export default function BulletListEditor({
  value,
  onChange,
  placeholder = 'Describe an accomplishment...',
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}) {
  // Deliberately NOT filtering out empty lines here: a freshly-added empty
  // row must stay visible as its own input until the user types into it or
  // removes it. Strip a legacy leading "- " for display (older saved data
  // stored bullets with the dash baked in); new edits are stored plain.
  const rows = value.split('\n').map((line) => line.replace(/^- /, ''));

  const updateRow = (index: number, newText: string) => {
    const next = [...rows];
    next[index] = newText;
    onChange(next.join('\n'));
  };

  const removeRow = (index: number) => {
    const next = rows.filter((_, i) => i !== index);
    onChange(next.join('\n'));
  };

  const addRow = () => {
    onChange([...rows, ''].join('\n'));
  };

  return (
    <div className="space-y-2">
      {rows.map((row, index) => (
        <div key={index} className="flex items-start gap-2">
          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground" />
          <Input
            value={row}
            onChange={(e) => updateRow(index, e.target.value)}
            placeholder={placeholder}
            className="flex-1"
          />
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => removeRow(index)}
            className="shrink-0 text-muted-foreground hover:text-destructive"
            aria-label="Remove bullet point"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
      <Button type="button" variant="outline" size="sm" onClick={addRow}>
        <PlusCircle className="mr-2 h-3.5 w-3.5" /> Add bullet point
      </Button>
    </div>
  );
}
