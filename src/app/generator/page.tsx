"use client";

import React, { useState } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Sparkles, 
  BookOpen, 
  Users, 
  ChevronRight, 
  Loader2, 
  Printer, 
  FileDown, 
  AlertCircle,
  Lightbulb,
  CheckCircle2,
  Calendar
} from 'lucide-react';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { generateInclusiveLessonPlan, GenerateInclusiveLessonPlanOutput } from '@/ai/flows/generate-inclusive-lesson-plan';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';

export default function GeneratorPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [topic, setTopic] = useState('');
  const [classId, setClassId] = useState('');
  const [result, setResult] = useState<GenerateInclusiveLessonPlanOutput | null>(null);

  // Mock data for classes and students in them
  const classesMock = [
    { 
      id: '2b', 
      name: '2º Ano B', 
      grade: 'Fundamental I',
      students: [
        { name: 'João Silva', needsTags: ['Autismo Nível 1', 'TDAH'] },
        { name: 'Maria Santos', needsTags: ['Dislexia'] },
        { name: 'Ana Oliveira', needsTags: ['Altas Habilidades'] }
      ]
    },
    { 
      id: '5a', 
      name: '5º Ano A', 
      grade: 'Fundamental I',
      students: [
        { name: 'Pedro Souza', needsTags: ['Baixa Visão'] }
      ]
    }
  ];

  const handleGenerate = async () => {
    if (!topic || !classId) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha o tema e selecione uma turma.",
        variant: "destructive"
      });
      return;
    }

    setLoading(true);
    try {
      const selectedClass = classesMock.find(c => c.id === classId);
      if (!selectedClass) throw new Error("Classe não encontrada");

      const res = await generateInclusiveLessonPlan({
        lessonTopic: topic,
        schoolGrade: selectedClass.name,
        students: selectedClass.students
      });
      setResult(res);
      toast({
        title: "Plano Gerado!",
        description: "As adaptações nominais foram criadas com sucesso.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "Erro na geração",
        description: "Ocorreu um problema ao processar seu pedido. Tente novamente.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8 pb-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight mb-2 flex items-center gap-3">
            <Sparkles className="h-8 w-8 text-accent fill-accent/10" />
            Gerador de Aula Inclusiva
          </h2>
          <p className="text-muted-foreground">
            A tecnologia a serviço da inclusão. Gere estratégias pedagógicas personalizadas 
            citando nominalmente os alunos com necessidades específicas.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-4 space-y-6">
            <Card className="border-none shadow-sm sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Configurações</CardTitle>
                <CardDescription>Defina o contexto da aula.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="class">Selecionar Turma</Label>
                  <Select onValueChange={setClassId} value={classId}>
                    <SelectTrigger className="bg-muted/20 border-muted">
                      <SelectValue placeholder="Qual turma?" />
                    </SelectTrigger>
                    <SelectContent>
                      {classesMock.map(c => (
                        <SelectItem key={c.id} value={c.id}>
                          {c.name} - {c.grade}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="topic">Tema da Aula</Label>
                  <Input 
                    id="topic" 
                    placeholder="Ex: Sistema Solar, Frações, Revolução Francesa..." 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="bg-muted/20 border-muted"
                  />
                </div>

                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                   <div className="flex gap-3 text-xs text-primary font-medium leading-relaxed">
                     <AlertCircle className="h-4 w-4 shrink-0" />
                     <span>A IA levará em conta as particularidades de cada aluno cadastrado na turma selecionada.</span>
                   </div>
                </div>

                <Button 
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground py-6 text-lg"
                  onClick={handleGenerate}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      Gerar Aula Adaptada
                      <ChevronRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-8">
            {!result && !loading && (
              <div className="flex flex-col items-center justify-center py-20 px-6 border-2 border-dashed rounded-2xl bg-white/50 text-center">
                <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center mb-6">
                  <BookOpen className="h-10 w-10 text-muted-foreground/40" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Aguardando definição</h3>
                <p className="text-muted-foreground max-w-sm mb-8">
                  Configure os detalhes à esquerda e clique em gerar para ver a mágica pedagógica acontecer aqui.
                </p>
                <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-muted-foreground">
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-success" /> Adaptado para Autismo</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-success" /> Suporte para TDAH</span>
                  <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-success" /> Estratégias Visuais</span>
                </div>
              </div>
            )}

            {loading && (
              <div className="space-y-6">
                <Card className="border-none shadow-sm animate-pulse">
                  <CardHeader>
                    <div className="h-8 w-2/3 bg-muted rounded-md mb-2" />
                    <div className="h-4 w-1/2 bg-muted rounded-md" />
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="h-4 w-full bg-muted rounded-md" />
                    <div className="h-4 w-full bg-muted rounded-md" />
                    <div className="h-4 w-3/4 bg-muted rounded-md" />
                  </CardContent>
                </Card>
                <div className="flex flex-col items-center justify-center py-10 gap-4">
                  <Loader2 className="h-8 w-8 text-primary animate-spin" />
                  <p className="text-sm font-medium text-muted-foreground">Analisando perfis dos alunos...</p>
                </div>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <Card className="border-none shadow-sm bg-white">
                  <CardHeader className="border-b border-muted/50 pb-6">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                           <Badge className="bg-success/10 text-success border-success/20 hover:bg-success/20">Finalizado com Sucesso</Badge>
                           <span className="text-xs text-muted-foreground flex items-center gap-1 font-medium"><Calendar className="h-3 w-3" /> {new Date().toLocaleDateString('pt-BR')}</span>
                        </div>
                        <CardTitle className="text-2xl font-bold">Plano de Aula: {topic}</CardTitle>
                        <CardDescription className="text-base mt-1">
                          Baseado na turma: <span className="font-semibold text-foreground">{classesMock.find(c => c.id === classId)?.name}</span>
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                         <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                            <Printer className="h-4 w-4" />
                         </Button>
                         <Button variant="outline" size="icon" className="rounded-full h-10 w-10">
                            <FileDown className="h-4 w-4" />
                         </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-8 space-y-10">
                    <section className="space-y-4">
                      <h4 className="text-lg font-bold flex items-center gap-2 text-primary">
                        <BookOpen className="h-5 w-5" /> Explicação Geral
                      </h4>
                      <p className="text-foreground leading-relaxed text-lg bg-muted/10 p-4 rounded-xl border border-muted/30 italic">
                        "{result.explanation}"
                      </p>
                    </section>

                    <section className="space-y-4">
                      <h4 className="text-lg font-bold flex items-center gap-2 text-primary">
                        <Lightbulb className="h-5 w-5" /> Atividade Prática
                      </h4>
                      <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10">
                        <p className="leading-relaxed whitespace-pre-wrap">{result.activity}</p>
                      </div>
                    </section>

                    <section className="space-y-6 pt-4 border-t border-muted/50">
                      <h4 className="text-lg font-bold flex items-center gap-2 text-accent">
                        <Users className="h-5 w-5" /> Adaptações Nominais (O Pulso da Inclusão)
                      </h4>
                      <div className="grid gap-4">
                        {result.adaptations.map((adaptation, i) => (
                          <div 
                            key={i} 
                            className="bg-accent/5 p-6 rounded-2xl border-l-4 border-accent shadow-sm flex flex-col sm:flex-row gap-4 sm:items-start"
                          >
                            <div className="bg-accent text-white h-10 w-10 rounded-full flex items-center justify-center font-bold shrink-0 shadow-md">
                              {adaptation.studentName.charAt(0)}
                            </div>
                            <div className="space-y-2">
                              <p className="font-bold text-accent-foreground text-lg">{adaptation.studentName}</p>
                              <p className="text-foreground leading-relaxed text-base">{adaptation.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  </CardContent>
                </Card>

                <div className="flex justify-center gap-4">
                  <Button variant="outline" onClick={() => setResult(null)}>Criar outro Plano</Button>
                  <Button className="bg-primary text-white">Salvar na Turma</Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
