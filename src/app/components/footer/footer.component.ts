import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { CONTACT_CONFIG } from '../../config/contact.config';
import { NAV_LINKS } from '../../data/nav.data';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  protected readonly site = SITE_CONFIG;
  protected readonly contact = CONTACT_CONFIG;
  protected readonly navLinks = NAV_LINKS;
  protected readonly currentYear = new Date().getFullYear();
}
