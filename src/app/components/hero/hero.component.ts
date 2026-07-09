import { Component } from '@angular/core';
import { HERO_CONFIG } from '../../config/hero.config';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { buildWhatsappUrl } from '../../shared/utils/whatsapp-link.util';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  protected readonly hero = HERO_CONFIG;
  protected readonly ctaUrl = buildWhatsappUrl(HERO_CONFIG.whatsappMessage);
}
