'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating inclusive lesson plans.
 *
 * - generateInclusiveLessonPlan - A function that generates a personalized, inclusive lesson plan.
 * - GenerateInclusiveLessonPlanInput - The input type for the generateInclusiveLessonPlan function.
 * - GenerateInclusiveLessonPlanOutput - The return type for the generateInclusiveLessonPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const StudentNeedsSchema = z.object({
  name: z.string().describe('The name of the student.'),
  needsTags: z.array(z.string()).describe('An array of specific neurodivergent needs for the student (e.g., "Autismo Nível 1", "TDAH").'),
});

const GenerateInclusiveLessonPlanInputSchema = z.object({
  lessonTopic: z.string().describe('The main topic of the lesson (e.g., "Sistema Solar").'),
  schoolGrade: z.string().describe('The school grade for which the lesson plan is being created (e.g., "2º Ano B").'),
  students: z.array(StudentNeedsSchema).describe('A list of students in the class with their names and specific needs.'),
});
export type GenerateInclusiveLessonPlanInput = z.infer<typeof GenerateInclusiveLessonPlanInputSchema>;

const IndividualAdaptationSchema = z.object({
  studentName: z.string().describe('The name of the student for whom this adaptation is intended.'),
  description: z.string().describe('A specific adaptation tailored for the student.'),
});

const GenerateInclusiveLessonPlanOutputSchema = z.object({
  explanation: z.string().describe('A general explanation of the lesson content.'),
  activity: z.string().describe('A description of a practical activity for the lesson.'),
  adaptations: z.array(IndividualAdaptationSchema).describe('An array of specific adaptations, each tailored for a named student with neurodivergent needs.'),
});
export type GenerateInclusiveLessonPlanOutput = z.infer<typeof GenerateInclusiveLessonPlanOutputSchema>;

export async function generateInclusiveLessonPlan(input: GenerateInclusiveLessonPlanInput): Promise<GenerateInclusiveLessonPlanOutput> {
  return generateInclusiveLessonPlanFlow(input);
}

const generateLessonPlanPrompt = ai.definePrompt({
  name: 'generateLessonPlanPrompt',
  input: { schema: GenerateInclusiveLessonPlanInputSchema },
  output: { schema: GenerateInclusiveLessonPlanOutputSchema },
  prompt: `Você é um pedagogo especialista em inclusão. Sua tarefa é criar um plano de aula detalhado e adaptado para uma turma heterogênea.

Crie uma aula sobre o tema: "{{{lessonTopic}}}" para a turma "{{{schoolGrade}}}".

A turma possui os seguintes alunos com necessidades específicas:
{{#each students}}
- Nome: {{{name}}}, Necessidades: {{#each needsTags}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/each}}

Por favor, gere uma resposta em formato JSON contendo as seguintes chaves:
- 'explanation': Uma explicação geral e concisa do conteúdo da aula.
- 'activity': Uma descrição detalhada de uma atividade prática interativa para a aula.
- 'adaptations': Um array de objetos, onde cada objeto deve ter as chaves 'studentName' e 'description'. Cada objeto neste array deve detalhar uma adaptação específica e personalizada para os alunos com necessidades especiais listados acima, citando o nome do aluno nominalmente na descrição da adaptação quando apropriado, para garantir sua inclusão total na atividade e na explicação geral.

Certifique-se de que a estrutura JSON esteja correta e completa.`,
});

const generateInclusiveLessonPlanFlow = ai.defineFlow(
  {
    name: 'generateInclusiveLessonPlanFlow',
    inputSchema: GenerateInclusiveLessonPlanInputSchema,
    outputSchema: GenerateInclusiveLessonPlanOutputSchema,
  },
  async (input) => {
    const { output } = await generateLessonPlanPrompt(input);
    return output!;
  }
);
