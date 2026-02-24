import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ShieldCheck, User, Calendar } from 'lucide-react';
import { NEURODIVERSITY_TAGS } from '@/lib/types';

export function StudentForm() {
  return (
    <div className="grid gap-6 py-4">
      <div className="grid gap-2">
        <Label htmlFor="name">Nome Completo do Aluno</Label>
        <div className="relative">
          <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input id="name" placeholder="Ex: Lucas Gabriel Ferreira" className="pl-10" />
        </div>
        <p className="text-[10px] text-muted-foreground flex items-center gap-1">
          <ShieldCheck className="h-3 w-3" /> Este dado é protegido por políticas de privacidade escolar.
        </p>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="dob">Data de Nascimento</Label>
        <div className="relative">
          <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input id="dob" type="date" className="pl-10" />
        </div>
      </div>
      <div className="grid gap-2">
        <Label>Perfil de Necessidade / Neurodivergência</Label>
        <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto p-3 border rounded-md bg-muted/30">
          {NEURODIVERSITY_TAGS.map((tag) => (
            <div key={tag} className="flex items-center gap-2">
              <input type="checkbox" id={`form-${tag}`} className="rounded border-gray-300 text-primary focus:ring-primary h-4 w-4" />
              <label htmlFor={`form-${tag}`} className="text-xs font-medium cursor-pointer">{tag}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
