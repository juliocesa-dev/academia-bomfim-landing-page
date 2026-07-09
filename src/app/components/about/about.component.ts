import { Component } from '@angular/core';
import { ABOUT_TEXT, DIFFERENTIALS } from '../../data/about.data';
import { SITE_CONFIG } from '../../config/site.config';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent {
  protected readonly aboutText = ABOUT_TEXT;
  protected readonly differentials = DIFFERENTIALS;
  protected readonly gymName = SITE_CONFIG.gymName;
}
