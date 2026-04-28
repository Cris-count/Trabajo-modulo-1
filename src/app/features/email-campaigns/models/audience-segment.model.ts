export interface AudienceSegment {
  id: string;
  name: string;
  description?: string;
  contactsCount: number;
  type: 'prospects' | 'clients' | 'inactive' | 'plan' | 'trial' | 'custom';
}
