import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { CONTACT_CONFIG } from '../../config/contact.config';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';
import { buildWhatsappUrl } from '../../shared/utils/whatsapp-link.util';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  protected readonly contact = CONTACT_CONFIG;
  protected readonly whatsappUrl = buildWhatsappUrl();
  protected readonly mapsEmbedUrl: SafeResourceUrl;

  constructor(sanitizer: DomSanitizer) {
    this.mapsEmbedUrl = sanitizer.bypassSecurityTrustResourceUrl(CONTACT_CONFIG.mapsEmbedUrl);
  }
}
