import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Download, FileText, Video, Presentation } from 'lucide-react';
import { mockSubjectDetails } from '@/lib/data';
import type { Material } from '@/lib/types';
import { Badge } from '@/components/ui/badge';

const getIconForMaterial = (type: Material['type']) => {
  switch (type) {
    case 'PDF': return <FileText className="h-5 w-5 text-primary" />;
    case 'Video': return <Video className="h-5 w-5 text-primary" />;
    case 'Slides': return <Presentation className="h-5 w-5 text-primary" />;
  }
};

export default function SubjectDetailPage({ params }: { params: { id: string } }) {
  // In a real app, you would fetch the subject details using params.id
  const subject = mockSubjectDetails;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">{subject.name}</h1>
        <p className="text-muted-foreground">{subject.semester}</p>
      </header>
      <Tabs defaultValue="syllabus">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="syllabus">Syllabus</TabsTrigger>
          <TabsTrigger value="materials">Supports</TabsTrigger>
          <TabsTrigger value="assignments">Devoirs</TabsTrigger>
          <TabsTrigger value="grades">Notes</TabsTrigger>
          <TabsTrigger value="attendance">Présence</TabsTrigger>
        </TabsList>
        <TabsContent value="syllabus">
          <Card>
            <CardHeader><CardTitle>Syllabus</CardTitle></CardHeader>
            <CardContent><p className="text-muted-foreground">{subject.syllabus}</p></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="materials">
          <Card>
            <CardHeader><CardTitle>Supports de cours</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titre</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subject.materials.map(material => (
                    <TableRow key={material.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        {getIconForMaterial(material.type)}
                        {material.title}
                      </TableCell>
                      <TableCell>{material.type}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" asChild>
                          <a href={material.url} download><Download className="h-4 w-4" /></a>
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="assignments">
          <Card>
            <CardHeader><CardTitle>Devoirs</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Titre</TableHead>
                    <TableHead>Échéance</TableHead>
                    <TableHead>Statut</TableHead>
                    <TableHead>Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subject.assignments.map(assignment => (
                    <TableRow key={assignment.id}>
                      <TableCell className="font-medium">{assignment.title}</TableCell>
                      <TableCell>{assignment.dueDate}</TableCell>
                      <TableCell><Badge variant={assignment.status === 'Graded' ? 'default' : 'secondary'}>{assignment.status}</Badge></TableCell>
                      <TableCell>{assignment.grade || 'N/A'}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="grades">
          <Card>
            <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Évaluation</TableHead>
                    <TableHead className="text-right">Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subject.grades.map(grade => (
                    <TableRow key={grade.id}>
                      <TableCell className="font-medium">{grade.assessment}</TableCell>
                      <TableCell className="text-right">{grade.score}/{grade.maxScore}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
         <TabsContent value="attendance">
          <Card>
            <CardHeader><CardTitle>Suivi des présences</CardTitle></CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="text-right">Statut</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {subject.attendance.map(att => (
                    <TableRow key={att.id}>
                      <TableCell className="font-medium">{att.date}</TableCell>
                      <TableCell className="text-right">
                        <Badge variant={att.status === 'Present' ? 'secondary' : 'destructive'}>{att.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
