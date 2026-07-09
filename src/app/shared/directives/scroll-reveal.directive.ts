import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

export type ScrollRevealVariant = 'fade-in' | 'slide-up';

@Directive({
  selector: '[appScrollReveal]',
  standalone: true,
})
export class ScrollRevealDirective implements OnInit, OnDestroy {
  @Input('appScrollReveal') variant: ScrollRevealVariant = 'fade-in';
  @Input() revealThreshold = 0.15;
  @Input() revealDelay = 0;

  private observer?: IntersectionObserver;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
  ) {}

  ngOnInit(): void {
    const element = this.el.nativeElement;
    const baseClass = this.variant === 'slide-up' ? 'scroll-reveal-slide-up' : 'scroll-reveal-fade-in';
    this.renderer.addClass(element, baseClass);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      this.renderer.addClass(element, 'is-visible');
      return;
    }

    if (this.revealDelay > 0) {
      this.renderer.setStyle(element, 'transition-delay', `${this.revealDelay}ms`);
    }

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.renderer.addClass(element, 'is-visible');
          this.observer?.unobserve(element);
        }
      },
      { threshold: this.revealThreshold },
    );
    this.observer.observe(element);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
