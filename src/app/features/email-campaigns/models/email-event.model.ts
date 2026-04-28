export interface EmailEvent {
  id: string;
  campaignId: string;
  recipientEmail: string;
  recipientCompanyId?: string;
  eventType:
    | 'sent'
    | 'delivered'
    | 'opened'
    | 'clicked'
    | 'bounced'
    | 'spam'
    | 'unsubscribed';
  occurredAt: string;
}
