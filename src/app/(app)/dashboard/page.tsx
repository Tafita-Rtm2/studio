'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { mockNextCourse, mockAlerts, mockProgress } from '@/lib/data';
import { useAuth } from '@/context/auth-context';
import { Clock, MapPin, User, MessageCircle } from 'lucide-react';
import AskInsightChat from '@/components/app/ai/ask-insight-chat';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="space-y-6 pb-20">
      <header>
        <h1 className="text-3xl font-bold">Bonjour, {user.name.split(' ')[0]}!</h1>
        <div className="flex items-center gap-4 text-muted-foreground mt-1 flex-wrap">
          <span>{user.campus}</span>
          <span className="hidden sm:inline">&bull;</span>
          <span>{user.filiere}</span>
          <span className="hidden sm:inline">&bull;</span>
          <span>Niveau: {user.class}</span>
        </div>
      </header>

      <Card className="bg-primary/10 border-primary">
        <CardHeader>
          <CardTitle>Votre journée en un coup d’œil</CardTitle>
        </CardHeader>
        <CardContent>
          <h3 className="text-xl font-semibold">{mockNextCourse.name}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>{mockNextCourse.time}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>{mockNextCourse.room}</span>
            </div>
            <div className="flex items-center gap-2">
              <User size={16} />
              <span>{mockNextCourse.instructor}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alertes</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockAlerts.map(alert => (
              <div key={alert.id} className="flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-2 rounded-full mt-1">
                  <alert.icon className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{alert.title}</p>
                  <p className="text-sm text-muted-foreground">{alert.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Progression académique</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {mockProgress.map(subject => (
              <div key={subject.id}>
                <div className="flex justify-between mb-1">
                  <p className="font-medium text-sm">{subject.name}</p>
                  <p className="text-sm text-muted-foreground">{subject.progress}%</p>
                </div>
                <Progress value={subject.progress} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <Button className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg z-40" size="icon">
            <MessageCircle className="h-8 w-8" />
            <span className="sr-only">Ask Insight</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] md:sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Ask Insight</DialogTitle>
            <CardDescription>Posez une question sur votre emploi du temps, vos devoirs, etc.</CardDescription>
          </DialogHeader>
          <AskInsightChat />
        </DialogContent>
      </Dialog>
    </div>
  );
}
