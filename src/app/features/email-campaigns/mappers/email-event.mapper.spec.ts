import { EmailEventDto } from '../dto/email-event.dto';
import { mapEmailEventDtoToModel } from './email-event.mapper';

describe('email event mapper', () => {
  it('normalizes unknown event_type to sent', () => {
    const dto: EmailEventDto = {
      id: 'evt-1',
      campaign_id: 'camp-1',
      recipient_email: 'user@test.com',
      event_type: 'invalid-event',
      occurred_at: '2026-01-01T00:00:00.000Z',
    };

    const model = mapEmailEventDtoToModel(dto);
    expect(model.eventType).toBe('sent');
  });
});
