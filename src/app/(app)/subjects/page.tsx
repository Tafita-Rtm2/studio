import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { mockSubjects } from '@/lib/data';
import { ChevronRight } from 'lucide-react';

export default function SubjectsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Matières du semestre</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {mockSubjects.map(subject => (
          <Link href={`/subjects/${subject.id}`} key={subject.id} className="block">
            <Card className="hover:border-primary hover:shadow-md transition-all h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle>{subject.name}</CardTitle>
                  <CardDescription>{subject.semester}</CardDescription>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
