import { Component } from '@angular/core';
import { buildWhatsappUrl } from '../../shared/utils/whatsapp-link.util';

@Component({
  selector: 'app-whatsapp-button',
  standalone: true,
  templateUrl: './whatsapp-button.component.html',
  styleUrl: './whatsapp-button.component.scss',
})
export class WhatsappButtonComponent {
  protected readonly whatsappUrl = buildWhatsappUrl();
}
