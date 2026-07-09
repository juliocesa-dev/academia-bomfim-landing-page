import { Component } from '@angular/core';
import { TESTIMONIALS } from '../../data/testimonials.data';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.scss',
})
export class TestimonialsComponent {
  protected readonly testimonials = TESTIMONIALS;
}
