'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockServiceRequests, mockPaymentHistory, mockStudents } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Download, Upload } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

const getBadgeVariant = (status: string) => {
  switch (status) {
    case 'Validé': return 'default';
    case 'En cours': return 'secondary';
    case 'Refusé': return 'destructive';
    default: return 'outline';
  }
}

const ADMIN_CODE = "GSI Madagascar";

export default function ServicesPage() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [code, setCode] = useState('');
  const { toast } = useToast();

  const handleCodeCheck = () => {
    if (code === ADMIN_CODE) {
      setIsAuthorized(true);
      toast({ title: "Access Granted", description: "Welcome to the admin services." });
    } else {
      toast({ variant: "destructive", title: "Access Denied", description: "The code entered is incorrect." });
    }
  };

  if (!isAuthorized) {
    return (
       <AlertDialog open={!isAuthorized}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Admin Access Required</AlertDialogTitle>
            <AlertDialogDescription>
              Please enter the access code to manage administrative services.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2">
            <Label htmlFor="access-code">Access Code</Label>
            <Input 
                id="access-code"
                type="password"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter admin code"
            />
          </div>
          <AlertDialogFooter>
             <Button type="submit" onClick={handleCodeCheck}>Submit</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    )
  }

  return (
    <Tabs defaultValue="new-request" className="w-full">
      <TabsList className="grid w-full grid-cols-5">
        <TabsTrigger value="new-request">Nouvelle Demande</TabsTrigger>
        <TabsTrigger value="my-requests">Mes Demandes</TabsTrigger>
        <TabsTrigger value="payments">Paiements</TabsTrigger>
        <TabsTrigger value="student-management">Gestion des étudiants</TabsTrigger>
        <TabsTrigger value="timetable-management">Gestion de l'emploi du temps</TabsTrigger>
      </TabsList>
      <TabsContent value="new-request">
        <Card>
          <CardHeader>
            <CardTitle>Faire une demande administrative</CardTitle>
            <CardDescription>Sélectionnez le type de document et soumettez votre demande.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="request-type">Type de document</Label>
              <Select>
                <SelectTrigger id="request-type">
                  <SelectValue placeholder="Sélectionnez un document" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="attestation">Attestation de présence</SelectItem>
                  <SelectItem value="transcript">Relevé de notes</SelectItem>
                  <SelectItem value="certificate">Certificat de scolarité</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
                <Label htmlFor="reason">Motif (optionnel)</Label>
                <Textarea id="reason" placeholder="Entrez le motif de votre demande ici." />
            </div>
            <Button>Soumettre la demande</Button>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="my-requests">
        <Card>
          <CardHeader>
            <CardTitle>Historique de vos demandes</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type de demande</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockServiceRequests.map(req => (
                  <TableRow key={req.id}>
                    <TableCell className="font-medium">{req.type}</TableCell>
                    <TableCell>{req.date}</TableCell>
                    <TableCell className="text-right">
                      <Badge variant={getBadgeVariant(req.status)}>{req.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
       <TabsContent value="payments">
        <Card>
          <CardHeader>
            <CardTitle>Historique des paiements</CardTitle>
            <CardDescription>Consultez vos paiements de frais de scolarité et téléchargez les reçus.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Mois</TableHead>
                  <TableHead>Montant (Ar)</TableHead>
                  <TableHead>Date de paiement</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead className="text-right">Reçu</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockPaymentHistory.map(p => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.month}</TableCell>
                    <TableCell>{p.amount.toLocaleString()}</TableCell>
                    <TableCell>{p.date}</TableCell>
                    <TableCell>
                      <Badge variant={p.status === 'Payé' ? 'secondary' : 'destructive'}>{p.status}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {p.status === 'Payé' && (
                        <Button variant="ghost" size="icon" asChild>
                          <a href={p.receiptUrl} download><Download className="h-4 w-4" /></a>
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="student-management">
        <Card>
          <CardHeader>
            <CardTitle>Liste des étudiants</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Étudiant</TableHead>
                  <TableHead>ID</TableHead>
                  <TableHead>Filière</TableHead>
                  <TableHead>Niveau</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStudents.map(student => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={student.avatarUrl} alt={student.name} />
                          <AvatarFallback>{student.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {student.name}
                      </div>
                    </TableCell>
                    <TableCell>{student.studentId}</TableCell>
                    <TableCell>{student.filiere}</TableCell>
                    <TableCell>{student.class}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </TabsContent>
      <TabsContent value="timetable-management">
        <Card>
          <CardHeader>
            <CardTitle>Gestion de l'emploi du temps</CardTitle>
            <CardDescription>Uploadez le fichier de l'emploi du temps pour le publier à tous les étudiants.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Label htmlFor="timetable-file">Fichier de l'emploi du temps (JSON)</Label>
            <Input id="timetable-file" type="file" />
            <Button>
                <Upload className="mr-2 h-4 w-4" />
                Uploader et Publier
            </Button>
          </CardContent>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
