'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockSubjects, mockStudentAttendance } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Upload } from 'lucide-react';

const getBadgeVariant = (status: 'Present' | 'Absent' | 'Late') => {
  switch (status) {
    case 'Present': return 'secondary';
    case 'Absent': return 'destructive';
    case 'Late': return 'default';
    default: return 'outline';
  }
}

export default function ProfessorDashboardPage() {

  return (
    <Tabs defaultValue="attendance" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="attendance">Suivi des présences</TabsTrigger>
        <TabsTrigger value="publish">Publier Contenu</TabsTrigger>
      </TabsList>
      <TabsContent value="attendance">
        <Card>
          <CardHeader>
            <CardTitle>Présences par matière</CardTitle>
            <CardDescription>Sélectionnez une matière et une date pour voir les présences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                 <Select>
                    <SelectTrigger className="w-full sm:w-[200px]">
                    <SelectValue placeholder="Matière" />
                    </SelectTrigger>
                    <SelectContent>
                    {mockSubjects.map(subject => (
                        <SelectItem key={subject.id} value={subject.name.toLowerCase().replace(/ /g, '-')}>{subject.name}</SelectItem>
                    ))}
                    </SelectContent>
                </Select>
                <Input type="date" defaultValue={new Date().toISOString().substring(0, 10)} className="w-full sm:w-auto" />
                <Button>Afficher</Button>
            </div>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>ID Étudiant</TableHead>
                  <TableHead className="text-right">Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStudentAttendance.map(att => (
                  <TableRow key={att.id}>
                    <TableCell className="font-medium">{att.studentName}</TableCell>
                    <TableCell>{att.studentId}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={getBadgeVariant(att.status)}>{att.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="publish">
        <Card>
          <CardHeader>
            <CardTitle>Publier un nouveau contenu</CardTitle>
            <CardDescription>Partagez des leçons, devoirs ou corrections avec vos étudiants.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject-select">Matière</Label>
               <Select>
                <SelectTrigger id="subject-select">
                  <SelectValue placeholder="Sélectionnez une matière" />
                </SelectTrigger>
                <SelectContent>
                  {mockSubjects.map(subject => (
                    <SelectItem key={subject.id} value={subject.name}>{subject.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
             <div className="space-y-2">
              <Label htmlFor="content-type">Type de contenu</Label>
               <Select>
                <SelectTrigger id="content-type">
                  <SelectValue placeholder="Sélectionnez un type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lesson">Leçon / Support de cours</SelectItem>
                  <SelectItem value="assignment">Devoir</SelectItem>
                  <SelectItem value="correction">Correction</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="title">Titre</Label>
                <Input id="title" placeholder="Ex: Chapitre 3 - Les Graphes" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Description (optionnel)</Label>
                <Textarea id="description" placeholder="Brève description du contenu" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="file-upload">Fichier</Label>
                <Input id="file-upload" type="file" />
            </div>
            <Button>
                <Upload className="mr-2 h-4 w-4" />
                Publier
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
