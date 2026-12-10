import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmButton } from '@ui/button';
import { startingPrice } from '@app/content/plans';
import { Parallax } from '@app/core/motion';
import { TrackCta, WHATSAPP_MESSAGES, WhatsappLink } from '@app/core/whatsapp';
import { Icon } from '../atoms/icon';
import { Wrap } from '../atoms/layout';
import { TextImports } from '../atoms/text';
import { SectionLink } from '@app/core/current-path';

/** Hero: etiqueta, H1 en Good Timing, subtítulo, dos acciones y la ilustración de marca. */
@Component({
  selector: 'app-hero',
  imports: [
    Parallax,
    SectionLink,
    HlmButton,
    Icon,
    NgOptimizedImage,
    TextImports,
    TrackCta,
    WhatsappLink,
    Wrap,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="inicio" aria-labelledby="hero-title" class="pt-12 pb-16 md:pt-16 md:pb-24">
      <div appWrap class="grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <p appEyebrow class="mb-4">Estudio digital en Pachuca · Trabajamos con todo México</p>
          <h1 appH1 id="hero-title">Tu negocio, listo para vender en internet.</h1>
          <p appLead class="mt-4">
            Hacemos tu sitio web, tu tienda en línea o el sistema que te falta. Empieza con un
            diagnóstico gratis de 3 minutos y te decimos qué necesitas (y qué no).
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a hlmBtn appSection="diagnostico" appTrack="hero">Haz tu diagnóstico gratis</a>
            <a hlmBtn variant="outline" [appWhatsapp]="messages.general" location="hero">
              <app-icon name="chat" />Escríbenos por WhatsApp
            </a>
          </div>
          <p appNote class="mt-4">Sin costo ni compromiso · {{ startingPrice }}</p>
        </div>
        <!-- min-w-0: sin esto el ancho natural de la ilustración estira la columna de la rejilla. -->
        <figure appParallax class="m-0 min-w-0">
          <img
            class="parallax-near mx-auto block h-auto w-full max-w-125"
            ngSrc="/images/hero-negocio-online.png"
            width="638"
            height="612"
            priority
            alt="Ilustración de trazo: una persona trabaja en su computadora portátil y levanta el pulgar, rodeada de un globo terráqueo, un carrito de compras y una gráfica que sube."
          />
        </figure>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly messages = WHATSAPP_MESSAGES;
  protected readonly startingPrice = startingPrice();
}
