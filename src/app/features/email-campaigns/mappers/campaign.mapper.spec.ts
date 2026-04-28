import { CampaignDto } from '../dto/campaign.dto';
import { mapCampaignDtoToModel } from './campaign.mapper';

describe('campaign mapper', () => {
  it('maps snake_case dto fields to camelCase model fields', () => {
    const dto: CampaignDto = {
      id: 'camp-1',
      name: 'Campaign',
      subject: 'Subject',
      preview_text: 'Preview',
      sender_name: 'Sender',
      sender_email: 'sender@test.com',
      status: 'sent',
      audience_name: 'All users',
      created_at: '2026-01-01T00:00:00.000Z',
      updated_at: '2026-01-02T00:00:00.000Z',
    };

    const model = mapCampaignDtoToModel(dto);
    expect(model.previewText).toBe('Preview');
    expect(model.senderName).toBe('Sender');
    expect(model.senderEmail).toBe('sender@test.com');
    expect(model.audienceName).toBe('All users');
  });

  it('normalizes unknown status to draft', () => {
    const dto: CampaignDto = {
      id: 'camp-2',
      name: 'Campaign',
      subject: 'Subject',
      preview_text: 'Preview',
      sender_name: 'Sender',
      sender_email: 'sender@test.com',
      status: 'non-existing-status',
      audience_name: 'All users',
      created_at: '2026-01-01T00:00:00.000Z',
      updated_at: '2026-01-02T00:00:00.000Z',
    };

    const model = mapCampaignDtoToModel(dto);
    expect(model.status).toBe('draft');
  });
});
