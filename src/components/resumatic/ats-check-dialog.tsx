'use client';

import { useContext, useMemo, useState } from 'react';
import { ResumeContext } from '@/contexts/resume-context';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, AlertTriangle, XCircle, ClipboardCheck } from 'lucide-react';
import { runAtsCheck, type CheckStatus } from '@/lib/ats-check';

const STATUS_ICON: Record<CheckStatus, React.ReactNode> = {
  pass: <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />,
  warn: <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0" />,
  fail: <XCircle className="h-4 w-4 text-destructive shrink-0" />,
};

function scoreColor(score: number): string {
  if (score >= 80) return 'text-emerald-600';
  if (score >= 50) return 'text-amber-500';
  return 'text-destructive';
}

export default function AtsCheckDialog() {
  const { resumeData } = useContext(ResumeContext);
  const [open, setOpen] = useState(false);

  const report = useMemo(() => runAtsCheck(resumeData), [resumeData, open]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <ClipboardCheck className="mr-2 h-4 w-4" /> ATS Check
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>ATS Readiness Check</DialogTitle>
          <DialogDescription>
            A quick heuristic check of common resume-parsing and content issues. This runs entirely in your browser.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-1">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-muted-foreground">Overall score</span>
            <span className={`text-2xl font-bold ${scoreColor(report.score)}`}>{report.score}/100</span>
          </div>
          <Progress value={report.score} />
        </div>

        <ul className="space-y-3 max-h-[50vh] overflow-y-auto pr-1">
          {report.checks.map((check) => (
            <li key={check.id} className="flex items-start gap-2 text-sm">
              {STATUS_ICON[check.status]}
              <div>
                <p className="font-medium text-foreground">{check.label}</p>
                <p className="text-muted-foreground">{check.message}</p>
              </div>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}
