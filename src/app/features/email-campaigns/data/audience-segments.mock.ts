import { AudienceSegment } from '../models/audience-segment.model';

export const AUDIENCE_SEGMENTS_MOCK: AudienceSegment[] = [
  {
    id: 'seg-prospects-all',
    name: 'Prospects — all',
    description: 'Leads y cuentas aún no convertidas.',
    contactsCount: 1840,
    type: 'prospects',
  },
  {
    id: 'seg-clients-basic',
    name: 'Clients — Basic',
    description: 'Clientes en plan Basic.',
    contactsCount: 312,
    type: 'clients',
  },
  {
    id: 'seg-clients-pro',
    name: 'Clients — Pro',
    description: 'Clientes en plan Pro.',
    contactsCount: 180,
    type: 'clients',
  },
  {
    id: 'seg-inactive',
    name: 'Inactive companies',
    description: 'Sin actividad en los últimos 90 días.',
    contactsCount: 94,
    type: 'inactive',
  },
  {
    id: 'seg-trial',
    name: 'Trial companies',
    description: 'Cuentas en periodo de prueba.',
    contactsCount: 245,
    type: 'trial',
  },
];
