export interface FaqItem {
  question: string;
  answer: string;
}

// PLACEHOLDER: mocked FAQ content, adjust freely.
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Preciso fazer avaliação física antes de começar?',
    answer:
      'Sim, toda aula experimental inclui uma avaliação inicial rápida com nossa equipe para entender seu objetivo e nível atual.',
  },
  {
    question: 'Existe taxa de matrícula ou fidelidade?',
    answer: 'Não. O plano Bomfim não tem taxa de matrícula nem contrato de fidelidade mínimo.',
  },
  {
    question: 'Qual o horário de funcionamento?',
    answer: 'Funcionamos de segunda a sexta das 6h às 22h, e aos sábados das 8h às 14h.',
  },
  {
    question: 'Vocês oferecem plano anual?',
    answer: 'Não, trabalhamos com um plano exclusivo de mensalidade.',
  },
  {
    question: 'Vocês oferecem aulas em grupo?',
    answer: 'Sim, o plano já inclui acesso a todas as aulas coletivas da grade semanal, sem custo adicional.',
  },
];
