import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';
import { type Copy } from '@app/content/copy';
import { CopyText } from '../atoms/copy';
import { Heading3 } from '../atoms/text';

/** Paso del proceso: número + título + descripción (ruta "Cómo trabajamos"). */
@Component({
  selector: 'li[appProcessStep]',
  imports: [CopyText, Heading3],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'grid content-start gap-3' },
  template: `
    <div class="flex items-center gap-3">
      <span
        aria-hidden="true"
        class="grid size-10 shrink-0 place-items-center rounded-pill bg-navy font-bold text-white tabular-nums"
        >{{ number() }}</span
      >
      @if (connected()) {
        <!-- Hilo hacia el paso siguiente: cruza el hueco de la rejilla (-me-6 = el gap-6 del <ol>). -->
        <span
          aria-hidden="true"
          class="-me-6 hidden h-0.5 flex-1 origin-left bg-sand transition-transform delay-(--motion-fast) duration-(--motion-base) revealing:scale-x-0 md:block"
        ></span>
      }
    </div>
    <h3 appH3>{{ heading() }}</h3>
    <p class="text-muted-foreground"><app-copy [value]="text()" /></p>
  `,
})
export class ProcessStep {
  readonly number = input.required<number>();
  readonly heading = input.required<string>();
  readonly text = input.required<Copy>();
  /** Dibuja el hilo hacia el paso siguiente: falso en el último. */
  readonly connected = input(false, { transform: booleanAttribute });
}
