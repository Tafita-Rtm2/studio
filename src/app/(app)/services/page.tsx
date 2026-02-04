import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { mockServiceRequests } from '@/lib/data';

const getBadgeVariant = (status: string) => {
  switch (status) {
    case 'Validé': return 'default';
    case 'En cours': return 'secondary';
    case 'Refusé': return 'destructive';
    default: return 'outline';
  }
}

export default function ServicesPage() {
  return (
    <Tabs defaultValue="new-request" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="new-request">Nouvelle Demande</TabsTrigger>
        <TabsTrigger value="my-requests">Mes Demandes</TabsTrigger>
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
    </Tabs>
  );
}
