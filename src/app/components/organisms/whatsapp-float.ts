import { ChangeDetectionStrategy, Component } from '@angular/core';
import { WHATSAPP_MESSAGES, WhatsappLink } from '@app/core/whatsapp';
import { WhatsappGlyph } from '../atoms/whatsapp-glyph';

/**
 * Botón flotante de WhatsApp, presente en todas las pantallas. Lleva el ícono y el verde oficiales
 * de WhatsApp; el texto y el glifo van en azul marino (6.5:1), porque el blanco sobre ese verde
 * solo da 2:1.
 */
@Component({
  selector: 'app-whatsapp-float',
  imports: [WhatsappGlyph, WhatsappLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="fixed end-4 bottom-4 z-(--z-float) inline-flex min-h-13 items-center gap-2 rounded-pill border-2 border-white bg-whatsapp ps-4 pe-5 font-bold text-navy shadow-md transition-colors hover:bg-whatsapp-hover"
      [appWhatsapp]="message"
      location="flotante"
      aria-label="Escríbenos por WhatsApp"
    >
      <app-whatsapp-glyph /><span aria-hidden="true">WhatsApp</span>
    </a>
  `,
})
export class WhatsappFloat {
  protected readonly message = WHATSAPP_MESSAGES.general;
}
