import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockTimetable } from '@/lib/data';
import { cn } from '@/lib/utils';

const days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
const timeSlots = Array.from({ length: 6 }, (_, i) => `${8 + i * 2}:00`);

export default function TimetablePage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Emploi du temps - Vue de la semaine</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-6 gap-px bg-border rounded-lg overflow-hidden border">
          {/* Header row */}
          <div className="p-2 font-semibold bg-card">Heure</div>
          {days.map(day => (
            <div key={day} className="p-2 font-semibold text-center bg-card">{day}</div>
          ))}

          {/* Time slots and courses */}
          {timeSlots.map(time => (
            <>
              <div key={time} className="p-2 font-semibold bg-card flex items-center justify-center">
                {time}
              </div>
              {days.map((_, dayIndex) => {
                const course = mockTimetable.find(c => c.day === dayIndex + 1 && c.time.startsWith(time.split(':')[0]));
                return (
                  <div key={`${time}-${dayIndex}`} className="bg-card p-1 min-h-[120px]">
                    {course && (
                      <div className={cn("rounded-md p-2 h-full flex flex-col justify-center", course.color)}>
                        <p className="font-bold text-sm text-gray-800">{course.name}</p>
                        <p className="text-xs text-gray-600">{course.instructor}</p>
                        <p className="text-xs text-gray-600 mt-1">{course.time} | {course.room}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
