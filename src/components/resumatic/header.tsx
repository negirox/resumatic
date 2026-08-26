'use client';

import { useContext, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Download, Save, Menu, Loader2, Link as LinkIcon, Edit, Pointer } from 'lucide-react';
import Link from 'next/link';
import { ResumeContext, ResumeProvider } from '@/contexts/resume-context';
import type { Template } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { saveAs } from 'file-saver';
import { generateDocx } from '@/app/actions';
import { usePathname } from 'next/navigation';
import { exportResumeAsPdf, prepareResumeHtmlForDocx } from '@/lib/export-utils';


export default function Header() {
    const pathname = usePathname();
    const isBuildPage = pathname === '/build';

    const HeaderContent = () => {
        const { template, dispatch } = useContext(ResumeContext) || {};
        const { toast } = useToast();
        const [isExportingDocx, setIsExportingDocx] = useState(false);
        const [isExportingPdf, setIsExportingPdf] = useState(false);
        const isExporting = isExportingDocx || isExportingPdf;

        const handleTemplateChange = (value: Template) => {
            dispatch?.({ type: 'SET_TEMPLATE', payload: value });
        };

        const handleSaveProgress = () => {
            toast({
            title: "Progress Saved!",
            description: "Your resume data has been saved to your browser.",
            });
        };

        const handleExportPdf = async () => {
            setIsExportingPdf(true);
            try {
                await exportResumeAsPdf('resume-content', 'resume.pdf');
            } catch (e) {
                toast({
                    title: "Error exporting PDF",
                    description: e instanceof Error ? e.message : "There was a problem generating the PDF file.",
                    variant: 'destructive',
                });
                console.error(e);
            } finally {
                setIsExportingPdf(false);
            }
        };

        const handleExportDocx = async () => {
            setIsExportingDocx(true);
            try {
                const styledHtml = prepareResumeHtmlForDocx('resume-content');
                const content = `
                    <!DOCTYPE html>
                    <html>
                    <head>
                    <meta charset="UTF-8">
                    <title>Resume</title>
                    </head>
                    <body>
                    ${styledHtml}
                    </body>
                    </html>
                `;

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
                description: e instanceof Error ? e.message : "There was a problem generating the DOCX file.",
                variant: 'destructive',
                });
                console.error(e);
            } finally {
                setIsExportingDocx(false);
            }
        };

        return (
            <>
                 <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-muted-foreground">
                    <Link href="/blog" className="hover:text-primary flex items-center gap-1"><Pointer className="h-4 w-4"/>Guides</Link>
                    <Link href="/faq" className="hover:text-primary flex items-center gap-1"><Pointer className="h-4 w-4"/>FAQ</Link>
                    <Link href="/about" className="hover:text-primary flex items-center gap-1"><Pointer className="h-4 w-4"/>About</Link>
                    <Link href="/contact" className="hover:text-primary flex items-center gap-1"><Pointer className="h-4 w-4"/>Contact</Link>
                </nav>
                <div className="hidden md:flex items-center gap-2 md:gap-4">
                    {isBuildPage ? (
                        <>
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
                                    <SelectItem value="executive">Executive</SelectItem>
                                    <SelectItem value="compact">Compact</SelectItem>
                                    <SelectItem value="elegant">Elegant</SelectItem>
                                </SelectContent>
                                </Select>
                            </div>
                            <Button variant="outline" onClick={handleSaveProgress}>
                            <Save className="mr-2 h-4 w-4" /> Save
                            </Button>
                            <div className="flex gap-2">
                            <Button onClick={handleExportPdf} disabled={isExporting}>
                                {isExportingPdf ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                                PDF
                            </Button>
                            <Button onClick={handleExportDocx} variant="secondary" disabled={isExporting}>
                                {isExportingDocx ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                                DOCX
                            </Button>
                            </div>
                        </>
                    ) : (
                        <Button asChild>
                           <Link href="/build">Start Building</Link>
                        </Button>
                    )}
                </div>
                <div className="md:hidden">
                    <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                        <Menu className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {isBuildPage && (
                             <>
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
                                                <SelectItem value="executive">Executive</SelectItem>
                                                <SelectItem value="compact">Compact</SelectItem>
                                                <SelectItem value="elegant">Elegant</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleSaveProgress}>
                                    <Save className="mr-2 h-4 w-4" /> Save
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleExportPdf} disabled={isExporting}>
                                    {isExportingPdf ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                                    Export PDF
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={handleExportDocx} disabled={isExporting}>
                                    {isExportingDocx ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Download className="mr-2 h-4 w-4" />}
                                    Export DOCX
                                </DropdownMenuItem>
                            </>
                        )}
                        {!isBuildPage && (
                            <DropdownMenuItem asChild>
                              <Link href="/build"><Edit className="mr-2 h-4 w-4"/>Start Building</Link>
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                        <Link href="/blog"><Pointer className="mr-2 h-4 w-4" />Guides</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                        <Link href="/faq"><Pointer className="mr-2 h-4 w-4" />FAQ</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                        <Link href="/about"><Pointer className="mr-2 h-4 w-4" />About</Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                        <Link href="/contact"><Pointer className="mr-2 h-4 w-4" />Contact</Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </>
        )
    }

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between h-16 px-4 md:px-8 bg-background/80 backdrop-blur-sm border-b">
      <Link href="/">
        <h1 className="text-2xl font-headline font-bold text-primary">Resumatic</h1>
      </Link>
      {isBuildPage ? (
          <ResumeProvider>
              <HeaderContent/>
          </ResumeProvider>
      ) : (
          <HeaderContent/>
      )}
    </header>
  );
}
