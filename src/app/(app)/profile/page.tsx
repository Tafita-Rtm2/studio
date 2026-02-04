import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { mockUser } from '@/lib/data';
import { Separator } from '@/components/ui/separator';

export default function ProfilePage() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      <Card className="md:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Informations Personnelles</CardTitle>
          <Button variant="outline">Modifier</Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage src={mockUser.avatarUrl} alt={mockUser.name} />
              <AvatarFallback>{mockUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold">{mockUser.name}</h2>
              <p className="text-muted-foreground">{mockUser.email}</p>
            </div>
          </div>
          <Separator />
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Matricule</p>
              <p className="font-medium">{mockUser.studentId}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Filière</p>
              <p className="font-medium">{mockUser.major}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Niveau</p>
              <p className="font-medium">{mockUser.level}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Campus</p>
              <p className="font-medium">{mockUser.campus}</p>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>QR Code Étudiant</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center gap-4">
          <div className="p-4 bg-white rounded-lg">
             <Image 
                src={mockUser.qrCodeUrl} 
                alt="Student QR Code"
                width={200}
                height={200}
                data-ai-hint="qr code"
                className="rounded-md"
              />
          </div>
          <p className="text-center text-sm text-muted-foreground">Utilisez ce code pour la présence et l'accès aux services.</p>
        </CardContent>
      </Card>
    </div>
  );
}
