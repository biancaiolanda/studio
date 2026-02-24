import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { GraduationCap, Users, Plus, ChevronRight, Settings, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ClassesPage() {
  const classesMock = [
    { id: '1', name: '2º Ano B', grade: 'Fundamental I', period: 'Matutino', students: 28, needs: 3, room: 'Sexto 02' },
    { id: '2', name: '5º Ano A', grade: 'Fundamental I', period: 'Vespertino', students: 30, needs: 5, room: 'Sexto 05' },
    { id: '3', name: '8º Ano C', grade: 'Fundamental II', period: 'Matutino', students: 25, needs: 2, room: 'Lab 01' },
    { id: '4', name: '1º Ano A', grade: 'Fundamental I', period: 'Matutino', students: 22, needs: 1, room: 'Sexto 01' },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Minhas Turmas</h2>
            <p className="text-muted-foreground">Visualize e organize suas turmas para 2024.</p>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-white flex gap-2">
            <Plus className="h-4 w-4" /> Nova Turma
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {classesMock.map((cls) => (
            <Card key={cls.id} className="border-none shadow-sm group hover:ring-2 hover:ring-primary/20 transition-all">
              <CardHeader className="pb-4">
                <div className="flex justify-between items-start">
                   <div className="bg-primary/10 p-3 rounded-xl">
                      <GraduationCap className="h-6 w-6 text-primary" />
                   </div>
                   <div className="flex gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                        <Settings className="h-4 w-4" />
                      </Button>
                   </div>
                </div>
                <div className="mt-4">
                  <CardTitle className="text-xl font-bold">{cls.name}</CardTitle>
                  <CardDescription className="flex items-center gap-2 font-medium">
                    {cls.grade} <span className="h-1 w-1 rounded-full bg-muted-foreground/30" /> Sala: {cls.room}
                  </CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted/30 p-3 rounded-lg border border-muted">
                    <p className="text-[10px] uppercase font-bold text-muted-foreground mb-1 flex items-center gap-1">
                      <Users className="h-3 w-3" /> Total Alunos
                    </p>
                    <p className="text-lg font-bold">{cls.students}</p>
                  </div>
                  <div className="bg-accent/5 p-3 rounded-lg border border-accent/20">
                    <p className="text-[10px] uppercase font-bold text-accent mb-1 flex items-center gap-1">
                      <Users className="h-3 w-3" /> Inclusão
                    </p>
                    <p className="text-lg font-bold text-accent">{cls.needs}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-6">
                   <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {cls.period}</span>
                   <Badge variant="outline" className="text-[10px] font-bold uppercase">Ativa</Badge>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <Button variant="outline" size="sm" asChild>
                     <Link href="/students">Gerenciar Alunos</Link>
                   </Button>
                   <Button size="sm" className="bg-primary text-white group-hover:bg-primary" asChild>
                     <Link href="/generator">Gerar Aula <ChevronRight className="h-4 w-4 ml-1" /></Link>
                   </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
