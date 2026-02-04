import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { mockDevelopedSkills, mockCareerOpportunities } from '@/lib/data';
import { ArrowRight } from 'lucide-react';

export default function CareerInsightPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold">Career Insight</h1>
        <p className="text-muted-foreground">Votre portail vers l'orientation professionnelle.</p>
      </header>
      <Card>
        <CardHeader>
          <CardTitle>Compétences Développées</CardTitle>
          <CardDescription>Aperçu des compétences que vous avez acquises.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockDevelopedSkills.map(skill => (
            <div key={skill.id}>
              <div className="flex justify-between mb-1">
                <p className="font-medium">{skill.name}</p>
                <p className="text-sm text-muted-foreground">{skill.level}%</p>
              </div>
              <Progress value={skill.level} />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Opportunités Recommandées</CardTitle>
          <CardDescription>Offres de stages et d'emplois de nos partenaires.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockCareerOpportunities.map(opp => (
            <div key={opp.id} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
              <div>
                <h3 className="font-semibold">{opp.title}</h3>
                <p className="text-sm text-muted-foreground">{opp.company} - <span className="font-medium text-primary">{opp.type}</span></p>
              </div>
              <Button variant="ghost" size="icon" asChild>
                <a href={opp.url} target="_blank" rel="noopener noreferrer">
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
