'use client';
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/context/auth-context';
import { mockUpcomingActivities } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Edit, Save } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');

  if (!user) return null;

  const handleSave = () => {
    updateUser({ name });
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
       <Card className="overflow-hidden">
          <CardHeader className="p-0 relative h-24 bg-primary/20">
             <div className="absolute top-4 right-4 flex gap-2">
                <Button variant="outline" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
             </div>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <div className="flex items-end gap-4 -mt-16">
                <Avatar className="h-28 w-28 border-4 border-background">
                  <AvatarImage src={user.avatarUrl} alt={user.name} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                    {isEditing ? (
                      <div className="flex items-center gap-2">
                        <Input value={name} onChange={(e) => setName(e.target.value)} className="text-2xl font-bold" />
                        <Button size="icon" onClick={handleSave}><Save className="h-4 w-4" /></Button>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <h1 className="text-2xl font-bold">{user.name}</h1>
                        <Button variant="ghost" size="icon" onClick={() => setIsEditing(true)}><Edit className="h-4 w-4" /></Button>
                      </div>
                    )}
                    <p className="text-muted-foreground">{user.class}</p>
                </div>
            </div>
            
            <div className="mt-6 grid grid-cols-2 gap-4">
                <Button variant="secondary" className="w-full justify-center">Achievements</Button>
                <Button variant="secondary" className="w-full justify-center">Notes</Button>
            </div>
          </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>About</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm">{user.about}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Upcoming activities</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockUpcomingActivities.map(activity => (
            <div key={activity.id} className="flex items-center gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg">
                <activity.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold">{activity.title}</p>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
              </div>
              <div className="text-sm text-muted-foreground">{activity.date}</div>
               <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
