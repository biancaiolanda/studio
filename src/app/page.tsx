import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, Users, Sparkles, Plus, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  // Mock data for dashboard summary
  const stats = [
    { label: 'Turmas Ativas', value: '4', icon: GraduationCap, color: 'text-primary' },
    { label: 'Alunos Inscritos', value: '112', icon: Users, color: 'text-blue-600' },
    { label: 'Alunos com Apoio Especializado', value: '12', icon: Users, color: 'text-accent' },
  ];

  const recentClasses = [
    { id: '1', name: '2º Ano B', grade: 'Fundamental I', students: 28, needs: 3 },
    { id: '2', name: '5º Ano A', grade: 'Fundamental I', students: 30, needs: 5 },
    { id: '3', name: '8º Ano C', grade: 'Fundamental II', students: 25, needs: 2 },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Bom dia, Prof. Oliveira</h2>
          <p className="text-muted-foreground">
            Bem-vindo à Inclusiva. Seu painel de apoio pedagógico para turmas heterogêneas.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`${stat.color} bg-background p-3 rounded-full border shadow-sm`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <div className="space-y-1">
                <CardTitle className="text-xl">Turmas Recentes</CardTitle>
                <CardDescription>Gerencie suas turmas e alunos.</CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/classes">Ver todas</Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                {recentClasses.map((cls) => (
                  <div key={cls.id} className="flex items-center justify-between group hover:bg-muted/50 p-3 rounded-lg transition-colors border border-transparent hover:border-border">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">
                        {cls.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold">{cls.name}</p>
                        <p className="text-xs text-muted-foreground">{cls.grade}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{cls.students} Alunos</p>
                      <p className="text-xs text-accent font-semibold">{cls.needs} com necessidades</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="bg-primary text-primary-foreground border-none shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Sparkles className="h-24 w-24" />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5" />
                  Gerador de Aula IA
                </CardTitle>
                <CardDescription className="text-primary-foreground/80">
                  Crie planos de aula adaptados para seus alunos em segundos.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed">
                  Nossa IA analisa o perfil de cada aluno da turma selecionada e sugere adaptações específicas para garantir a inclusão total.
                </p>
                <Button variant="secondary" className="w-full bg-white text-primary hover:bg-white/90" asChild>
                  <Link href="/generator">Começar novo plano</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-dashed border-2 bg-transparent">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <h4 className="font-semibold">Nova Turma</h4>
                  <p className="text-sm text-muted-foreground">Adicione uma nova turma para começar.</p>
                </div>
                <Button variant="outline" size="sm">Adicionar Turma</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
