import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TEAM } from '@app/content/home';
import { WHATSAPP_MESSAGES, WhatsappLink } from '@app/core/whatsapp';
import { SectionHead, Wrap } from '../atoms/layout';
import { LinkArrow } from '../atoms/link-arrow';
import { TextImports } from '../atoms/text';
import { Reveal } from '@app/core/motion';

/** Quiénes somos: los dos socios, con su formación y lo que hace cada uno en tu proyecto. */
@Component({
  selector: 'app-team',
  imports: [Reveal, LinkArrow, SectionHead, TextImports, WhatsappLink, Wrap],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="equipo" aria-labelledby="equipo-title" class="bg-surface py-section">
      <div appWrap>
        <header appSectionHead>
          <p appEyebrow>Quiénes somos</p>
          <h2 appH2 id="equipo-title">Un equipo pequeño, de principio a fin.</h2>
          <p appLead>
            Somos un estudio digital en Pachuca. Solo somos dos, y los dos te acompañamos desde el
            diagnóstico hasta el lanzamiento.
          </p>
        </header>
        <ul class="grid max-w-head gap-8 sm:grid-cols-2">
          @for (person of team; track person.name) {
            <li
              [appReveal]="$index"
              class="flex min-w-0 items-center gap-4 sm:grid sm:content-start sm:gap-4"
            >
              <img
                class="aspect-square w-24 shrink-0 rounded-md bg-surface object-cover sm:aspect-4/5 sm:w-full"
                [src]="person.photo"
                width="480"
                height="480"
                [alt]="'Retrato de ' + person.name"
                loading="lazy"
                decoding="async"
              />
              <div class="grid gap-1">
                <b class="text-base">{{ person.name }}</b>
                <span appNote>{{ person.title }}</span>
                <span class="text-sm">{{ person.role }}</span>
              </div>
            </li>
          }
        </ul>
        <p appReveal class="mt-8">
          <a appLinkArrow [appWhatsapp]="messages.team" location="equipo"
            >Escríbele al equipo por WhatsApp</a
          >
        </p>
      </div>
    </section>
  `,
})
export class Team {
  protected readonly team = TEAM;
  protected readonly messages = WHATSAPP_MESSAGES;
}
