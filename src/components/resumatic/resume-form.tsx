'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { User, GraduationCap, Briefcase, Lightbulb, FolderKanban, Award, Palette, ListPlus } from 'lucide-react';
import PersonalInfoForm from './form-sections/personal-info-form';
import EducationForm from './form-sections/education-form';
import ExperienceForm from './form-sections/experience-form';
import SkillsForm from './form-sections/skills-form';
import ProjectsForm from './form-sections/projects-form';
import CertificationsForm from './form-sections/certifications-form';
import CustomSectionsForm from './form-sections/custom-sections-form';
import ThemeForm from './form-sections/theme-form';

const formTabs = [
    { value: 'personal', label: 'Personal Info', icon: User },
    { value: 'education', label: 'Education', icon: GraduationCap },
    { value: 'experience', label: 'Experience', icon: Briefcase },
    { value: 'skills', label: 'Skills', icon: Lightbulb },
    { value: 'projects', label: 'Projects', icon: FolderKanban },
    { value: 'certifications', label: 'Certifications', icon: Award },
    { value: 'custom', label: 'More Sections', icon: ListPlus },
    { value: 'theme', label: 'Theme', icon: Palette },
]

export default function ResumeForm() {
  return (
    <Card className="w-full shadow-lg border-2 border-transparent focus-within:border-primary transition-colors duration-300">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Resume Details</CardTitle>
        <CardDescription>Fill in your details to create your resume. The preview will update in real-time.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="personal" className="w-full">
          <ScrollArea>
            <TabsList className="mb-4">
              {formTabs.map(tab => (
                <TabsTrigger key={tab.value} value={tab.value} className="gap-2">
                    <tab.icon className="h-4 w-4" />
                    {tab.label}
                </TabsTrigger>
              ))}
            </TabsList>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
          
          <TabsContent value="personal"><PersonalInfoForm /></TabsContent>
          <TabsContent value="education"><EducationForm /></TabsContent>
          <TabsContent value="experience"><ExperienceForm /></TabsContent>
          <TabsContent value="skills"><SkillsForm /></TabsContent>
          <TabsContent value="projects"><ProjectsForm /></TabsContent>
          <TabsContent value="certifications"><CertificationsForm /></TabsContent>
          <TabsContent value="custom"><CustomSectionsForm /></TabsContent>
          <TabsContent value="theme"><ThemeForm /></TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
