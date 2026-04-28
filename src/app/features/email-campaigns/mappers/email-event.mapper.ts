import { EmailEventDto } from '../dto/email-event.dto';
import { EmailEvent } from '../models/email-event.model';

const allowedEventTypes: EmailEvent['eventType'][] = ['sent', 'delivered', 'opened', 'clicked', 'bounced', 'spam', 'unsubscribed'];

function normalizeEventType(eventType: string): EmailEvent['eventType'] {
  return allowedEventTypes.includes(eventType as EmailEvent['eventType'])
    ? (eventType as EmailEvent['eventType'])
    : 'sent';
}

export function mapEmailEventDtoToModel(dto: EmailEventDto): EmailEvent {
  return {
    id: dto.id,
    campaignId: dto.campaign_id,
    recipientEmail: dto.recipient_email,
    recipientCompanyId: dto.recipient_company_id,
    eventType: normalizeEventType(dto.event_type),
    occurredAt: dto.occurred_at,
  };
}

export function mapEmailEventModelToDto(model: EmailEvent): EmailEventDto {
  return {
    id: model.id,
    campaign_id: model.campaignId,
    recipient_email: model.recipientEmail,
    recipient_company_id: model.recipientCompanyId,
    event_type: model.eventType,
    occurred_at: model.occurredAt,
  };
}
