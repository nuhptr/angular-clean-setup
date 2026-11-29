import { Directive, ElementRef, HostListener, input, inject } from "@angular/core"

/** Dumb directive: satu perilaku, tanpa dependency ke bisnis. */
@Directive({
    selector: "[appHighlight]",
})
export class HighlightDirective {
    private readonly elementRef = inject(ElementRef)

    readonly appHighlight = input("yellow")

    @HostListener("mouseenter")
    onMouseEnter(): void {
        this.highlight(this.appHighlight())
    }

    @HostListener("mouseleave")
    onMouseLeave(): void {
        this.highlight("")
    }

    private highlight(color: string): void {
        this.elementRef.nativeElement.style.backgroundColor = color
    }
}
