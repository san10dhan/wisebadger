import { Directive, inject, input, TemplateRef, ViewContainerRef } from '@angular/core';

interface EmptyContext<T> {
  $implicit: T[];
  appIfEmpty: T[];
}

@Directive({
  selector: '[appIfEmpty]',
  standalone: true,
})
export class IfEmptyDirective<T> {
  appIfEmpty = input.required<T[]>();

  appIfEmptyElse = input<TemplateRef<unknown> | null>(null);

  private templateRef = inject<TemplateRef<EmptyContext<T>>>(TemplateRef);

  private viewContainer = inject(ViewContainerRef);

  ngOnInit(): void {
    const items = this.appIfEmpty();

    this.viewContainer.clear();

    if (items.length === 0) {
      this.viewContainer.createEmbeddedView(this.templateRef, {
        $implicit: items,
        appIfEmpty: items,
      });
    } else {
      const elseTemplate = this.appIfEmptyElse();

      if (elseTemplate) {
        this.viewContainer.createEmbeddedView(elseTemplate);
      }
    }
  }
}
