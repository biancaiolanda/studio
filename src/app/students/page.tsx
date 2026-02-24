import React from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck, Plus, Search, Tag, Calendar, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { NEURODIVERSITY_TAGS } from '@/lib/types';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

export default function StudentsPage() {
  const studentsMock = [
    { id: '1', name: 'João Silva', dob: '2015-05-12', needs: ['Autismo Nível 1', 'TDAH'], class: '2º Ano B' },
    { id: '2', name: 'Maria Santos', dob: '2015-08-20', needs: ['Dislexia'], class: '2º Ano B' },
    { id: '3', name: 'Pedro Souza', dob: '2014-03-15', needs: ['Baixa Visão'], class: '5º Ano A' },
    { id: '4', name: 'Ana Oliveira', dob: '2015-01-10', needs: ['Altas Habilidades'], class: '2º Ano B' },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-2">Base de Alunos</h2>
            <p className="text-muted-foreground flex items-center gap-2">
              Gerencie o perfil de necessidades individuais dos seus alunos. 
              <span className="flex items-center gap-1 px-2 py-0.5 bg-success/10 text-success text-[10px] uppercase font-bold rounded border border-success/20">
                <ShieldCheck className="h-3 w-3" /> Protegido
              </span>
            </p>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground flex gap-2">
                <Plus className="h-4 w-4" /> Novo Aluno
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                   <ShieldCheck className="h-5 w-5 text-primary" />
                   <DialogTitle>Cadastrar Novo Aluno</DialogTitle>
                </div>
                <DialogDescription>
                  Os dados sensíveis são criptografados e acessíveis apenas pelo corpo docente autorizado.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-6 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Nome Completo do Aluno</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input id="name" placeholder="Ex: Lucas Gabriel Ferreira" className="pl-10" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="dob">Data de Nascimento</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="dob" type="date" className="pl-10" />
                    </div>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="class">Turma</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="2b">2º Ano B</SelectItem>
                        <SelectItem value="5a">5º Ano A</SelectItem>
                        <SelectItem value="8c">8º Ano C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid gap-2">
                  <Label>Perfil de Necessidade / Neurodivergência</Label>
                  <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-3 border rounded-md bg-muted/30">
                    {NEURODIVERSITY_TAGS.map((tag) => (
                      <div key={tag} className="flex items-center gap-2">
                        <input type="checkbox" id={tag} className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
                        <label htmlFor={tag} className="text-xs font-medium cursor-pointer">{tag}</label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancelar</Button>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">Salvar Aluno</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Buscar por nome ou diagnóstico..." className="pl-10 bg-muted/20 border-none shadow-none focus-visible:ring-1" />
          </div>
          <Button variant="ghost" size="icon">
            <Tag className="h-5 w-5 text-muted-foreground" />
          </Button>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {studentsMock.map((student) => (
            <Card key={student.id} className="border-none shadow-sm group hover:ring-2 hover:ring-primary/20 transition-all overflow-hidden">
              <CardContent className="p-0">
                <div className="p-5">
                  <div className="flex justify-between items-start mb-4">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <User className="h-6 w-6" />
                    </div>
                    <Badge variant="outline" className="text-[10px] font-bold text-muted-foreground uppercase flex gap-1 items-center">
                      <ShieldCheck className="h-3 w-3" /> Nominal
                    </Badge>
                  </div>
                  <h4 className="font-bold text-lg mb-1">{student.name}</h4>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {student.dob}</span>
                    <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
                    <span>{student.class}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {student.needs.map((need) => (
                      <Badge key={need} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20 border-none px-2 py-1 text-[10px]">
                        {need}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="bg-muted/30 px-5 py-3 flex justify-between items-center border-t border-muted">
                  <Button variant="link" size="sm" className="p-0 h-auto text-muted-foreground hover:text-primary">Ver histórico</Button>
                  <Button variant="ghost" size="sm" className="h-8 text-xs">Editar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
