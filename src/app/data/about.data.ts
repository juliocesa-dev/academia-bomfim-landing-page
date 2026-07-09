export interface Differential {
  icon: string;
  title: string;
  text: string;
}

// PLACEHOLDER: institutional differentials, adjust freely. Icons are simple
// inline SVG names resolved in about.component.html.
export const DIFFERENTIALS: Differential[] = [
  {
    icon: 'dumbbell',
    title: 'Estrutura completa',
    text: 'Equipamentos modernos de musculação e cardio, sempre revisados e disponíveis.',
  },
  {
    icon: 'clock',
    title: 'Horário estendido',
    text: 'Aberto de segunda a sábado, com horários que cabem na sua rotina.',
  },
  {
    icon: 'users',
    title: 'Professores presentes',
    text: 'Equipe qualificada acompanhando de perto sua evolução, não só o cronômetro.',
  },
  {
    icon: 'map-pin',
    title: 'Localização de bairro',
    text: 'Perto de casa, sem precisar enfrentar trânsito para manter a consistência.',
  },
];

// PLACEHOLDER: short institutional copy for the About section.
export const ABOUT_TEXT =
  'A Academia Bomfim nasceu para ser a academia de bairro que faz a diferença: estrutura completa, ' +
  'atendimento próximo e um ambiente que motiva a treinar todos os dias.';
