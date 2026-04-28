import { EmailTemplate } from '../models/email-template.model';

export const EMAIL_TEMPLATES_MOCK: EmailTemplate[] = [
  {
    id: 'tpl-welcome',
    name: 'Bienvenida',
    description: 'Onboarding limpio para nuevos usuarios y espacios de trabajo.',
    category: 'welcome',
    badge: 'Popular',
    isDefault: true,
  },
  {
    id: 'tpl-promotion',
    name: 'Promoción',
    description: 'Bloques para ofertas, descuentos y llamadas a la acción.',
    category: 'promotion',
  },
  {
    id: 'tpl-institutional',
    name: 'Institucional',
    description: 'Mensajes de marca, anuncios corporativos y comunicados.',
    category: 'institutional',
  },
  {
    id: 'tpl-product-update',
    name: 'Actualización de producto',
    description: 'Novedades, mejoras y notas de versión con enlaces a docs.',
    category: 'product-update',
  },
  {
    id: 'tpl-event',
    name: 'Invitación a evento o demo',
    description: 'Webinars, demos en vivo y recordatorios con calendario.',
    category: 'event',
    badge: 'Eventos',
  },
  {
    id: 'tpl-reactivation',
    name: 'Reactivación de cliente',
    description: 'Secuencias para cuentas inactivas o con bajo uso.',
    category: 'reactivation',
  },
  {
    id: 'tpl-blank',
    name: 'Blank template',
    description: 'Estructura mínima para diseñar desde cero en el editor.',
    category: 'blank',
  },
];
