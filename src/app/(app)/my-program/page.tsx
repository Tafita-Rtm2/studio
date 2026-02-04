'use client';

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Plus, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { mockReminders } from '@/lib/data';
import type { Reminder } from '@/lib/types';

export default function MyProgramPage() {
  const [reminders, setReminders] = useState<Reminder[]>(mockReminders);
  const [newReminderTitle, setNewReminderTitle] = useState('');
  const [newReminderTime, setNewReminderTime] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      reminders.forEach(reminder => {
        if (reminder.active && reminder.time === currentTime) {
          toast({
            title: '🔔 Rappel : C\'est l\'heure !',
            description: reminder.title,
          });
          // To avoid repeated notifications for the same minute
          toggleReminder(reminder.id, false);
        }
      });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [reminders, toast]);

  const addReminder = () => {
    if (!newReminderTitle || !newReminderTime) {
      toast({
        variant: 'destructive',
        title: 'Champs requis',
        description: 'Veuillez renseigner un titre et une heure.',
      });
      return;
    }
    const newReminder: Reminder = {
      id: `rem${Date.now()}`,
      title: newReminderTitle,
      time: newReminderTime,
      active: true,
    };
    setReminders([...reminders, newReminder]);
    setNewReminderTitle('');
    setNewReminderTime('');
  };

  const removeReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const toggleReminder = (id: string, active: boolean) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, active } : r));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Mon Programme de Rappels</CardTitle>
          <CardDescription>Créez des rappels personnalisés pour organiser votre journée d'étude.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              placeholder="Titre du rappel (ex: Réviser les maths)"
              value={newReminderTitle}
              onChange={(e) => setNewReminderTitle(e.target.value)}
            />
            <Input
              type="time"
              value={newReminderTime}
              onChange={(e) => setNewReminderTime(e.target.value)}
              className="w-full sm:w-auto"
            />
            <Button onClick={addReminder} className="w-full sm:w-auto">
              <Plus className="mr-2 h-4 w-4" /> Ajouter
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Mes Rappels</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
            {reminders.length === 0 && (
                <p className="text-muted-foreground text-center">Vous n'avez aucun rappel pour le moment.</p>
            )}
          {reminders.map(reminder => (
            <div key={reminder.id} className="flex items-center justify-between p-3 rounded-lg border">
              <div className="flex items-center gap-4">
                <Switch
                  checked={reminder.active}
                  onCheckedChange={(checked) => toggleReminder(reminder.id, checked)}
                />
                <div>
                  <p className="font-semibold">{reminder.title}</p>
                  <p className="text-sm text-muted-foreground">{reminder.time}</p>
                </div>
              </div>
              <Button variant="ghost" size="icon" onClick={() => removeReminder(reminder.id)}>
                <Trash2 className="h-4 w-4 text-destructive" />
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
