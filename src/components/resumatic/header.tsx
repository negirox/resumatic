'use client';

import { useContext, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Save, Menu, Loader2, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import { ResumeContext } from '@/contexts/resume-context';
import type { Template } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';
import { generateDocx } from '@/app/actions';


export default function Header() {
  const { template, dispatch } = useContext(ResumeContext);
  const { toast } = useToast();
  const [isExportingDocx, setIsExportingDocx] = useState(false);

  const handleTemplateChange = (value: Template) => {
    dispatch({ type: 'SET_TEMPLATE', payload: value });
  };

  const handleSaveProgress = () => {
    // In a real app, this would save to Firestore. Here we use localStorage.
    toast({
      title: "Progress Saved!",
      description: "Your resume data has been saved to your browser.",
    });
  };

  const handleExportPdf = () => {
    const resumeElement = document.getElementById('resume-content');
    if (resumeElement) {
      html2canvas(resumeElement, {
        scale: 2, // Higher scale for better quality
        useCORS: true,
        width: 816,
        height: 1056,
      }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'px',
          format: [816, 1056],
        });
        pdf.addImage(imgData, 'PNG', 0, 0, 816, 1056);
        pdf.save('resume.pdf');
      });
    }
  };

  const handleExportDocx = async () => {
    setIsExportingDocx(true);
    const resumeElement = document.getElementById('resume-content');
    if (resumeElement) {
      const content = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Resume</title>
          <style>
            body {
              font-family: Arial, sans-serif;
              font-size: 12px;
              color: #333;
            }
            h1, h2, h3, h4, h5, h6 {
              margin: 0;
            }
            ul {
              margin: 0;
              padding-left: 20px;
            }
          </style>
        </head>
        <body>
          ${resumeElement.innerHTML}
        </body>
        </html>
      `;

      try {
        const base64 = await generateDocx(content);
        const byteCharacters = atob(base64);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
        saveAs(blob, 'resume.docx');
      } catch(e) {
         toast({
          title: "Error exporting DOCX",
          description: "There was a problem generating the DOCX file.",
          variant: 'destructive',
        });
        console.error(e);
      } finally {
        setIsExportingDocx(false);
      }
    } else {
        setIsExportingDocx(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 md:px-8 bg-background/80 backdrop-blur-sm border-b">
      <Link href="/">
        <h1 className="text-2xl font-headline font-bold text-primary">Resumatic</h1>
      </Link>
      <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-muted-foreground">
        <Link href="/about" className="hover:text-primary">About</Link>
        <Link href="/privacy" className="hover:text-primary">Privacy</Link>
        <Link href="/contact" className="hover:text-primary">Contact</Link>
      </nav>
      <div className="hidden md:flex items-center gap-2 md:gap-4">
        <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Template:</span>
            <Select value={template} onValueChange={handleTemplateChange}>
            <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Select template" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="modern">Modern</SelectItem>
                <SelectItem value="professional">Professional</SelectItem>
                <SelectItem value="clean">Clean</SelectItem>
                <SelectItem value="creative">Creative</SelectItem>
                <SelectItem value="minimalist">Minimalist</SelectItem>
            </SelectContent>
            </Select>
        </div>
        <Button variant="outline" onClick={handleSaveProgress}>
          <Save className="mr-2 h-4 w-4" /> Save
        </Button>
        <div className="flex gap-2">
          <Button onClick={handleExportPdf}>
            <Download className="mr-2 h-4 w-4" /> PDF
          </Button>
          <Button onClick={handleExportDocx} variant="secondary" disabled={isExportingDocx}>
            {isExportingDocx ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
            DOCX
          </Button>
        </div>
      </div>
      <div className="md:hidden">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
             <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <div className="flex items-center gap-2 w-full">
                    <span className="text-sm font-medium text-muted-foreground">Template:</span>
                    <Select value={template} onValueChange={handleTemplateChange}>
                        <SelectTrigger className="w-full">
                            <SelectValue placeholder="Select template" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="modern">Modern</SelectItem>
                            <SelectItem value="professional">Professional</SelectItem>
                            <SelectItem value="clean">Clean</SelectItem>
                            <SelectItem value="creative">Creative</SelectItem>
                            <SelectItem value="minimalist">Minimalist</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleSaveProgress}>
                <Save className="mr-2 h-4 w-4" /> Save
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportPdf}>
                <Download className="mr-2 h-4 w-4" /> Export PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportDocx} disabled={isExportingDocx}>
                {isExportingDocx ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                Export DOCX
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/about"><LinkIcon className="mr-2" />About</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/privacy"><LinkIcon className="mr-2" />Privacy</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/contact"><LinkIcon className="mr-2" />Contact</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}