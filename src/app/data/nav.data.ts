export interface NavLink {
  label: string;
  href: string;
}

// Single source for anchor links — used by both the desktop navbar, the
// mobile menu and the footer "quick links" so they can never drift apart.
export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Planos', href: '#planos' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contato', href: '#contato' },
];
