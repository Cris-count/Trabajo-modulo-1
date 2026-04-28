import { DeliverabilitySettingsDto } from '../dto/deliverability-settings.dto';
import { mapDeliverabilitySettingsDtoToModel } from './deliverability-settings.mapper';

describe('deliverability settings mapper', () => {
  it('normalizes unknown sender reputation to unknown', () => {
    const dto: DeliverabilitySettingsDto = {
      domain: 'example.com',
      spf_configured: true,
      dkim_configured: true,
      dmarc_configured: false,
      unsubscribe_enabled: true,
      bounce_tracking_enabled: true,
      sender_reputation_status: 'invalid-status',
    };

    const model = mapDeliverabilitySettingsDtoToModel(dto);
    expect(model.senderReputationStatus).toBe('unknown');
  });
});
