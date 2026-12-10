import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROBLEMS } from '@app/content/home';
import { TrackCta } from '@app/core/whatsapp';
import { Wrap } from '../atoms/layout';
import { LinkArrow } from '../atoms/link-arrow';
import { TextImports } from '../atoms/text';
import { ProblemCard } from '../molecules/problem-card';
import { SectionLink } from '@app/core/current-path';
import { Reveal } from '@app/core/motion';

/** Problemas: tres dolores, la ilustración de marca y el cierre "tiene solución". */
@Component({
  selector: 'app-problems',
  imports: [Reveal, SectionLink, LinkArrow, ProblemCard, TextImports, TrackCta, Wrap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="problemas" aria-labelledby="problemas-title" class="py-section">
      <div appWrap>
        <div appReveal class="mb-12 grid items-center gap-8 md:grid-cols-2">
          <header class="grid max-w-head gap-4">
            <p appEyebrow>¿Te suena?</p>
            <h2 appH2 id="problemas-title">
              Tu negocio funciona, pero en internet todavía no se nota
            </h2>
          </header>
          <img
            class="mx-auto block h-auto w-full max-w-75 md:justify-self-end"
            src="/images/problemas-robot.svg"
            width="237"
            height="229"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="grid gap-6 md:grid-cols-3">
          @for (problem of problems; track problem.title) {
            <article
              appProblemCard
              [appReveal]="$index"
              [icon]="problem.icon"
              [heading]="problem.title"
              [text]="problem.text"
            ></article>
          }
        </div>
        <div
          appReveal
          class="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-md bg-sand px-6 py-6 md:px-8"
          data-surface="sand"
        >
          <p appH3 class="max-w-copy">Tus problemas tienen solución, y no siempre es la más cara</p>
          <a appLinkArrow appSection="planes" appTrack="problemas">Ver planes y precios</a>
        </div>
      </div>
    </section>
  `,
})
export class Problems {
  protected readonly problems = PROBLEMS;
}
