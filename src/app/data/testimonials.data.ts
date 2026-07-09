export interface Testimonial {
  name: string;
  role: string;
  photoUrl: string;
  text: string;
}

// PLACEHOLDER: mocked testimonials. Replace with real students' names,
// photos and quotes once available — no backend involved, just edit this array.
export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Marcos Silva',
    role: 'Aluno há 2 anos',
    photoUrl: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=200&h=200&fit=crop&crop=faces',
    text: 'Desde que entrei na Bomfim minha disposição mudou completamente. Estrutura excelente e os professores acompanham de perto.',
  },
  {
    name: 'Ana Paula Costa',
    role: 'Aluna há 8 meses',
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=faces',
    text: 'Horário estendido foi o que mais me ajudou. Consigo treinar antes do trabalho sem correria.',
  },
  {
    name: 'Rafael Andrade',
    role: 'Aluno há 1 ano',
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=faces',
    text: 'Ambiente motivador e equipamentos sempre em dia. Recomendo para quem quer resultado de verdade.',
  },
  {
    name: 'Juliana Reis',
    role: 'Aluna há 3 anos',
    photoUrl: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop&crop=faces',
    text: 'Já treinei em várias academias e a Bomfim tem o melhor custo-benefício da região, de longe.',
  },
];
