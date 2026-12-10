import { type IconName } from '@app/components/atoms/icon';
import { type Copy, tbd } from './copy';

/* Contenido en lista de la página de inicio, tal cual del prototipo v1. */

/** Logo de un cliente en la franja de confianza. `wordmark`: logotipo ancho, no marca cuadrada. */
export interface ClientLogo {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly wordmark?: boolean;
}

export const TRUST = {
  clients: [
    {
      src: '/images/logo-planifica-tu-vivienda.svg',
      alt: 'Planifica Tu Vivienda',
      width: 425,
      height: 138,
      wordmark: true,
    },
    { src: '/images/logo-bambalinas.png', alt: 'Bambalinas', width: 240, height: 241 },
    {
      src: '/images/logo-avila-vera.png',
      alt: 'Despacho contable Ávila Vera',
      width: 240,
      height: 275,
    },
  ] as readonly ClientLogo[],
  facts: [
    { icon: 'pin', text: 'Desde Pachuca para todo México' },
    {
      icon: 'clock',
      text: tbd('Te respondemos en menos de 1 día hábil', 'Por confirmar en la hoja de hechos'),
    },
  ] as readonly { readonly icon: IconName; readonly text: Copy }[],
};

export const PROBLEMS: readonly {
  readonly icon: IconName;
  readonly title: string;
  readonly text: string;
}[] = [
  {
    icon: 'search',
    title: '¿Los clientes no llegan?',
    text: 'Alguien busca lo que vendes y no apareces, y terminan comprando con alguien más.',
  },
  {
    icon: 'chat',
    title: 'Todo es a mano',
    text: 'Contestas precios, horarios y pedidos uno por uno. Pierdes tiempo y se te van clientes.',
  },
  {
    icon: 'grid',
    title: 'Tu operación vive en Excel',
    text: 'Inventario, citas o cotizaciones en hojas sueltas. Funciona, hasta que se te sale de las manos.',
  },
];

export const STEPS: readonly { readonly title: string; readonly text: Copy }[] = [
  {
    title: 'Diagnóstico',
    text: [
      'Revisamos juntos tu resultado en una videollamada de ',
      tbd('20 minutos'),
      ', sin costo.',
    ],
  },
  {
    title: 'Propuesta',
    text: 'Te mandamos por escrito qué haremos, en cuánto tiempo y cuánto cuesta.',
  },
  {
    title: 'Construcción',
    text: 'Avanzamos por etapas y ves cada avance en tu portal de cliente.',
  },
  {
    title: 'Lanzamiento',
    text: 'Publicamos, te enseñamos a usarlo y, si quieres, lo mantenemos mes a mes.',
  },
];

/** Vista ilustrativa del portal. TODO(dato): reemplazar por la captura real del portal. */
export const PORTAL = {
  project: 'Proyecto: sitio del plan Para crecer',
  progress: 60,
  rows: [
    { label: 'Diagnóstico', status: 'Listo', tone: 'done' },
    { label: 'Propuesta', status: 'Aprobada', tone: 'done' },
    { label: 'Diseño', status: 'En revisión', tone: 'doing' },
    { label: 'Lanzamiento', status: 'Pendiente', tone: 'todo' },
  ] as const,
};

/** Quiénes somos: somos dos y los dos aparecen con nombre, formación y lo que hacen. */
export const TEAM: readonly {
  readonly name: string;
  readonly title: string;
  readonly role: string;
  readonly photo: string;
}[] = [
  {
    name: 'Víctor Manuel Santos Martínez',
    title: 'Ing. en Software y Maestrante en Inteligencia Artificial',
    role: 'Diseño el plan de ruta y me comprometo con el desarrollo técnico',
    photo: '/images/equipo-victor.png',
  },
  {
    name: 'Alejandro Escobedo Alquicirez',
    title: 'Especialista UX y Maestrante en Innovación Empresarial',
    role: 'Diseño tu experiencia de usuario y estructuro tu plan de negocios',
    photo: '/images/equipo-alejandro.png',
  },
];

export const FAQ: readonly { readonly question: string; readonly answer: Copy }[] = [
  { question: '¿El sitio y el dominio son míos?', answer: tbd('Sí, quedan a tu nombre.') },
  { question: '¿Facturan?', answer: 'Sí. Los precios son más IVA y te damos factura.' },
  {
    question: '¿Cuánto tarda?',
    answer:
      'El plan Para empezar, 2 semanas desde que tenemos tu información. Lo hecho a la medida depende del alcance; el plazo va en la propuesta.',
  },
  {
    question: '¿Qué necesito para empezar?',
    answer:
      'Hacer el diagnóstico o escribirnos. Después te pedimos logo, fotos y datos básicos; si no los tienes, te ayudamos.',
  },
  {
    question: '¿Puedo pagar a meses?',
    answer:
      'Los proyectos a la medida, sí. Para los otros planes, es 50/50 (al inicio y al entregar).',
  },
  { question: '¿Incluye dominio y hosting?', answer: 'Sí, se incluye dominio y hosting.' },
  { question: '¿Trabajan fuera de Pachuca?', answer: 'Trabajamos en todo México vía remota.' },
  {
    question: '¿Qué pasa después de entregar?',
    answer:
      'Te enseñamos a usar tu sitio. Si quieres que lo mantengamos y mejoremos, tenemos un servicio mensual que se cotiza según tu proyecto.',
  },
];

/** Opciones de "¿Qué necesitas?" en el formulario de contacto. */
export const NEEDS = [
  'Sitio web',
  'Tienda en línea',
  'Sistema a la medida',
  'Todavía no sé',
] as const;
