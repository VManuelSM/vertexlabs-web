import { type Copy, tbd } from './copy';

/** Ficha de un caso real. Lo pendiente llega marcado; los testimonios solo con permiso por escrito. */
export interface CaseStudy {
  readonly id: string;
  readonly tag: string;
  readonly name: Copy;
  readonly challenge: Copy;
  readonly done: Copy;
  readonly result: Copy;
  readonly quote: Copy;
  readonly author: Copy;
  readonly url?: string;
  readonly image?: { readonly src: string; readonly alt: string };
  /** Cuando todavía no hay captura: el logo del cliente sobre el degradado de marca. */
  readonly logo?: {
    readonly src: string;
    readonly alt: string;
    readonly width: number;
    readonly height: number;
  };
}

export const CASES: readonly CaseStudy[] = [
  {
    id: 'planifica',
    tag: 'Diseño de vivienda en línea',
    name: 'Planifica Tu Vivienda',
    challenge: tbd('Vender planos y cotizaciones a todo el país sin visitas presenciales.'),
    done: 'Un sitio informativo con su guía paso a paso para construir tu casa.',
    result: 'Más de 130 proyectos vendidos.',
    quote: 'Fue muy rápido y me comprendieron, está hecho para mí.',
    author: 'Jesús Zambrano, dueño',
    url: 'https://planificatuvivienda.com/',
    image: {
      src: '/images/planifica-tu-vivienda.jpg',
      alt: 'Portada del sitio de Planifica Tu Vivienda en celular.',
    },
  },
  {
    // TODO(dato): captura del sitio de Bambalinas y su URL pública.
    id: 'bambalinas',
    tag: 'Club de oratoria',
    name: 'Bambalinas',
    challenge: tbd('Recibir visitantes nuevos y organizar a sus miembros.'),
    done: 'Un sitio con registro de visitantes y área de miembros, conectado a su programa de formación.',
    result: '10 sesiones gestionadas con un sistema y corriendo.',
    quote: 'Es maravilla.',
    author: 'Carolina Valero, socia del club de oratoria',
    logo: {
      src: '/images/logo-bambalinas.png',
      alt: 'Logo de Bambalinas',
      width: 240,
      height: 241,
    },
  },
  {
    // TODO(dato): captura del sitio del despacho.
    id: 'avila-vera',
    tag: 'Contabilidad',
    name: 'Despacho contable Ávila Vera',
    challenge: 'Contar con presencia en internet.',
    done: 'Página web con blog de publicaciones.',
    result: 'Más de 100 publicaciones sobre reformas fiscales.',
    quote: 'Me ayuda mucho a comunicar con mis clientes.',
    author: 'José Luis Ávila, director general',
    logo: {
      src: '/images/logo-avila-vera.png',
      alt: 'Logo del Despacho contable Ávila Vera',
      width: 240,
      height: 275,
    },
  },
];
