import { Component, HostListener, signal } from '@angular/core';
import { GALLERY_IMAGES } from '../../data/gallery.data';
import { ScrollRevealDirective } from '../../shared/directives/scroll-reveal.directive';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss',
})
export class GalleryComponent {
  protected readonly images = GALLERY_IMAGES;
  protected readonly selectedIndex = signal<number | null>(null);

  open(index: number): void {
    this.selectedIndex.set(index);
  }

  close(): void {
    this.selectedIndex.set(null);
  }

  next(event: Event): void {
    event.stopPropagation();
    const current = this.selectedIndex();
    if (current === null) return;
    this.selectedIndex.set((current + 1) % this.images.length);
  }

  prev(event: Event): void {
    event.stopPropagation();
    const current = this.selectedIndex();
    if (current === null) return;
    this.selectedIndex.set((current - 1 + this.images.length) % this.images.length);
  }

  @HostListener('document:keydown', ['$event'])
  handleKeydown(event: KeyboardEvent): void {
    if (this.selectedIndex() === null) return;
    if (event.key === 'Escape') this.close();
    if (event.key === 'ArrowRight') this.next(event);
    if (event.key === 'ArrowLeft') this.prev(event);
  }
}
