'use client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockTasks } from '@/lib/data';
import { Calendar, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';

export default function DashboardPage() {
  const [filter, setFilter] = useState('All');
  const filteredTasks = mockTasks.filter(task => {
    if (filter === 'All') return true;
    if (filter === 'To Do') return task.status === 'To Do';
    if (filter === 'In Progress') return task.status === 'In Progress';
    if (filter === 'Done') return task.status === 'Done';
    return true;
  });

  return (
    <div className="space-y-6">
       <CardHeader className="p-0">
          <CardTitle className="text-3xl font-bold">My tasks</CardTitle>
          <CardDescription>You have {mockTasks.length} tasks for this semester.</CardDescription>
       </CardHeader>
       
       <Tabs defaultValue="All" onValueChange={setFilter} className="w-full">
          <TabsList>
            <TabsTrigger value="All">All task</TabsTrigger>
            <TabsTrigger value="To Do">To do</TabsTrigger>
            <TabsTrigger value="In Progress">In progress</TabsTrigger>
            <TabsTrigger value="Done">Done</TabsTrigger>
          </TabsList>
       </Tabs>
       
       <div className="space-y-4">
        {filteredTasks.map(task => (
           <Card key={task.id}>
             <CardContent className="p-4 space-y-3">
               <div className="flex items-center gap-2">
                 <Badge 
                    className={
                        task.status === 'In Progress' ? 'bg-orange-400' : 
                        task.status === 'To Do' ? 'bg-blue-400' : 
                        'bg-green-400'
                    }
                 >{task.status}</Badge>
                 <p className="text-sm text-muted-foreground">{task.category}</p>
               </div>
               <h3 className="font-semibold">{task.title}</h3>
                {task.progress != null && <Progress value={task.progress} className="h-2" />}
               <div className="flex items-center justify-between text-sm text-muted-foreground">
                 <div className="flex items-center gap-2">
                   <Calendar size={14} />
                   <span>{task.dueDate}</span>
                 </div>
                 {task.comments != null && (
                    <div className="flex items-center gap-2">
                        <MessageSquare size={14} />
                        <span>{task.comments} comments</span>
                    </div>
                 )}
               </div>
             </CardContent>
           </Card>
        ))}
       </div>

    </div>
  );
}
