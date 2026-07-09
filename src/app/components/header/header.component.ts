import { Component, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { NAV_LINKS } from '../../data/nav.data';
import { buildWhatsappUrl } from '../../shared/utils/whatsapp-link.util';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly navLinks = NAV_LINKS;
  protected readonly isMenuOpen = signal(false);
  protected readonly ctaUrl = buildWhatsappUrl('Olá! Quero agendar uma aula na Academia Bomfim.');

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
