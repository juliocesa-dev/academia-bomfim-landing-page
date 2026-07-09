import { Component } from '@angular/core';
import { PLAN_CONFIG } from '../../config/plan.config';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { buildWhatsappUrl } from '../../shared/utils/whatsapp-link.util';

@Component({
  selector: 'app-plan',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './plan.component.html',
  styleUrl: './plan.component.scss',
})
export class PlanComponent {
  protected readonly plan = PLAN_CONFIG;
  protected readonly ctaUrl = buildWhatsappUrl(PLAN_CONFIG.whatsappMessage);
}
