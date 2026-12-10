import { formatWhatsapp, WHATSAPP_MESSAGES, whatsappUrl } from './whatsapp';
import { SITE } from './site-config';

describe('enlaces de WhatsApp', () => {
  it('arma el enlace con el mensaje codificado', () => {
    expect(whatsappUrl('52 771 000 0000', 'Hola, me interesa el plan Para crecer.')).toBe(
      'https://wa.me/527710000000?text=Hola%2C%20me%20interesa%20el%20plan%20Para%20crecer.',
    );
  });

  it('no inventa un enlace sin número', () => {
    expect(whatsappUrl(null, WHATSAPP_MESSAGES.general)).toBeNull();
  });

  it('usa el número del sitio, con lada de país y 10 dígitos', () => {
    expect(SITE.whatsappNumber).toBe('522821680291');
    expect(whatsappUrl(SITE.whatsappNumber, WHATSAPP_MESSAGES.general)).toBe(
      'https://wa.me/522821680291?text=Hola%2C%20vengo%20del%20sitio%20de%20Vertex%20Labs%20y%20quiero%20informaci%C3%B3n.',
    );
  });

  it('muestra el número agrupado para leerlo', () => {
    expect(formatWhatsapp('522821680291')).toBe('+52 282 168 0291');
    expect(formatWhatsapp('12345')).toBe('+12345');
  });

  it('arma el mensaje del diagnóstico como el prototipo', () => {
    expect(WHATSAPP_MESSAGES.diagnostic('Qué tan digital eres', 'Para empezar')).toBe(
      'Hola, hice el diagnóstico. Mi prioridad es Qué tan digital eres y me salió el plan Para empezar.',
    );
  });
});
