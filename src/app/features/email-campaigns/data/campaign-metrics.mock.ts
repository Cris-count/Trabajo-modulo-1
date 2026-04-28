import { CampaignMetric } from '../models/campaign-metric.model';
import { EmailEvent } from '../models/email-event.model';

export const CAMPAIGN_METRICS_MOCK: CampaignMetric[] = [
  {
    id: 'metric-sent-30d',
    label: 'Emails sent (30d)',
    value: '48,210',
    delta: '+6.2%',
    trend: 'up',
  },
  {
    id: 'metric-open-rate',
    label: 'Avg. open rate',
    value: '31.4%',
    delta: '+1.1 pts',
    trend: 'up',
  },
  {
    id: 'metric-ctr',
    label: 'Click-through rate',
    value: '8.7%',
    delta: '−0.4 pts',
    trend: 'down',
  },
  {
    id: 'metric-unsub',
    label: 'Unsubscribes',
    value: '0.3%',
    delta: 'stable',
    trend: 'stable',
  },
];

/** Sample events for mock `getCampaignEvents` filtering. */
export const EMAIL_EVENTS_MOCK: EmailEvent[] = [
  {
    id: 'evt-1',
    campaignId: 'camp-q1-grc-2026',
    recipientEmail: 'ana@example.com',
    recipientCompanyId: 'co-100',
    eventType: 'delivered',
    occurredAt: '2026-01-18T14:02:10.000Z',
  },
  {
    id: 'evt-2',
    campaignId: 'camp-q1-grc-2026',
    recipientEmail: 'ana@example.com',
    eventType: 'opened',
    occurredAt: '2026-01-18T15:30:00.000Z',
  },
  {
    id: 'evt-3',
    campaignId: 'camp-sox-may',
    recipientEmail: 'ops@acme.test',
    eventType: 'sent',
    occurredAt: '2026-04-26T09:00:05.000Z',
  },
  {
    id: 'evt-4',
    campaignId: 'camp-sox-may',
    recipientEmail: 'ops@acme.test',
    eventType: 'clicked',
    occurredAt: '2026-04-26T11:12:44.000Z',
  },
  {
    id: 'evt-5',
    campaignId: 'camp-renewal-reminder',
    recipientEmail: 'billing@contoso.test',
    eventType: 'bounced',
    occurredAt: '2026-04-15T10:01:00.000Z',
  },
];
