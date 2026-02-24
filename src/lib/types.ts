export interface Student {
  id: string;
  name: string;
  dob: string;
  needs: string[];
}

export interface Classroom {
  id: string;
  name: string;
  grade: string;
  students: Student[];
}

export const NEURODIVERSITY_TAGS = [
  "Autismo Nível 1",
  "Autismo Nível 2",
  "Autismo Nível 3",
  "TDAH",
  "Dislexia",
  "Discalculia",
  "Deficiência Intelectual",
  "Baixa Visão",
  "Deficiência Auditiva",
  "Altas Habilidades/Superdotação",
];
