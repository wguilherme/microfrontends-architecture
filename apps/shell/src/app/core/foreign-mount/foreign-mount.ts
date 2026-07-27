import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { ForeignProviderFactory } from './foreign-provider';

/**
 * Generic host for a non-Angular remote. Knows nothing about React (or any
 * other framework) — only the render/destroy DOM contract in foreign-provider.ts.
 * Any future framework remote that ships a compatible bridge provider mounts
 * here unchanged.
 */
@Component({
  selector: 'app-foreign-mount',
  template: '<div #mountPoint class="foreign-mount"></div>',
  styles: `
    .foreign-mount {
      display: block;
      height: 100%;
    }
  `,
})
export class ForeignMount implements OnChanges, OnDestroy {
  @Input({ required: true }) provider!: ForeignProviderFactory;
  @Input() basename?: string;

  @ViewChild('mountPoint', { static: true }) private mountPoint!: ElementRef<HTMLElement>;

  private instance?: ReturnType<ForeignProviderFactory>;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['provider']) {
      this.mount();
    }
  }

  ngOnDestroy(): void {
    this.unmount();
  }

  private mount(): void {
    this.unmount();
    this.instance = this.provider();
    this.instance.render({ dom: this.mountPoint.nativeElement, basename: this.basename });
  }

  private unmount(): void {
    this.instance?.destroy({ dom: this.mountPoint.nativeElement });
    this.instance = undefined;
  }
}
