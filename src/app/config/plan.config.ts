// Single-plan pricing/benefits. PLACEHOLDER values — trivial to update
// without touching any component template or logic.
export const PLAN_CONFIG = {
  name: 'Plano Bomfim',
  price: 'R$ 80,00',
  period: '/mês',
  ctaLabel: 'Quero esse plano',
  whatsappMessage: 'Olá! Vim pelo site, tenho interesse no plano da Academia Bomfim e gostaria de mais informações.',
  // PLACEHOLDER: real list of included benefits.
  features: [
    'Acesso ilimitado à musculação',
    'Aulas coletivas inclusas',
    'Avaliação física periódica',
    'Horário estendido, 5h às 22h',
    'Ambiente climatizado',
    'Sem taxa de matrícula',
  ],
} as const;
