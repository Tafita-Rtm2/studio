import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Separator } from '@/components/ui/separator';
import { mockNextCourse, mockDeadlines, mockProgress, mockAlerts } from '@/lib/data';
import { format } from 'date-fns';
import { Clock, BookOpen, User, Building, AlertCircle, CalendarCheck, Banknote } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Votre journée en un coup d’œil</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-2">Prochain cours</h3>
            <div className="p-4 rounded-lg bg-accent/20">
              <p className="font-bold text-primary">{mockNextCourse.name}</p>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                <span className="flex items-center gap-1.5"><Clock size={14} /> {mockNextCourse.time}</span>
                <span className="flex items-center gap-1.5"><Building size={14} /> {mockNextCourse.room}</span>
                <span className="flex items-center gap-1.5"><User size={14} /> {mockNextCourse.instructor}</span>
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div>
            <h3 className="text-lg font-medium mb-2">Échéances importantes</h3>
            <ul className="space-y-3">
              {mockDeadlines.map(deadline => (
                <li key={deadline.id} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    {deadline.type === 'assignment' ? <BookOpen className="text-accent" size={16} /> : <Banknote className="text-green-500" size={16} />}
                    <span>{deadline.title}</span>
                    {deadline.status && <span className="text-xs font-semibold text-destructive">{deadline.status}</span>}
                  </div>
                  <span className="font-medium">{format(new Date(deadline.dueDate), 'dd/MM/yyyy')}</span>
                </li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Alertes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockAlerts.map(alert => (
            <div key={alert.id} className="flex items-start gap-3">
              <alert.icon className="h-5 w-5 text-destructive mt-1" />
              <div>
                <p className="font-medium">{alert.title}</p>
                <p className="text-sm text-muted-foreground">{alert.description}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Progression par matière</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockProgress.map(subject => (
            <div key={subject.id}>
              <div className="flex justify-between items-center mb-1">
                <p className="text-sm font-medium">{subject.name}</p>
                <p className="text-sm font-medium">{subject.progress}%</p>
              </div>
              <Progress value={subject.progress} aria-label={`Progression de ${subject.name}`} />
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
