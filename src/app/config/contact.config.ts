// Business contact details. Every value here is a PLACEHOLDER — replace with
// the real academy data before launch. Nothing outside this file should ever
// hardcode a phone number, address or social handle.
export const CONTACT_CONFIG = {
  whatsappNumber: '5581998132358',
  whatsappDefaultMessage: 'Olá! Vim pelo site e gostaria de saber mais sobre a Academia Bomfim.',
  phoneDisplay: '(81) 99813-2358',
  // PLACEHOLDER: contact e-mail.
  email: 'contato@academiabomfim.com.br',
  address: {
    line1: 'R. Rodrigo Delamare, 102 - Várzea',
    line2: 'Recife - PE, 50970-410',
  },
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0!2d-34.9815982!3d-8.0337428!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7ab1bb18536ebdd%3A0x4668086b86a27430!2sAcademia%20Bomfim!5e0!3m2!1spt-BR!2sbr!4v1700000000000',
  hours: [
    { days: 'Segunda a Sexta', time: '05h às 22h' },
    { days: 'Sábado', time: '07h às 13h' },
    { days: 'Domingo', time: 'Fechado' },
  ],
  social: {
    instagram: 'https://www.instagram.com/academiabomfim/',
    facebook: 'https://www.facebook.com/AcademiaBomfim',
  },
} as const;
