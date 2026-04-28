import { DeliverabilitySettingsDto } from '../dto/deliverability-settings.dto';
import { DeliverabilitySettings } from '../models/deliverability-settings.model';

const allowedSenderReputationStatuses: DeliverabilitySettings['senderReputationStatus'][] = ['good', 'warning', 'bad', 'unknown'];

function normalizeSenderReputationStatus(status: string): DeliverabilitySettings['senderReputationStatus'] {
  return allowedSenderReputationStatuses.includes(status as DeliverabilitySettings['senderReputationStatus'])
    ? (status as DeliverabilitySettings['senderReputationStatus'])
    : 'unknown';
}

export function mapDeliverabilitySettingsDtoToModel(dto: DeliverabilitySettingsDto): DeliverabilitySettings {
  return {
    domain: dto.domain,
    spfConfigured: dto.spf_configured,
    dkimConfigured: dto.dkim_configured,
    dmarcConfigured: dto.dmarc_configured,
    unsubscribeEnabled: dto.unsubscribe_enabled,
    bounceTrackingEnabled: dto.bounce_tracking_enabled,
    senderReputationStatus: normalizeSenderReputationStatus(dto.sender_reputation_status),
  };
}

export function mapDeliverabilitySettingsModelToDto(model: DeliverabilitySettings): DeliverabilitySettingsDto {
  return {
    domain: model.domain,
    spf_configured: model.spfConfigured,
    dkim_configured: model.dkimConfigured,
    dmarc_configured: model.dmarcConfigured,
    unsubscribe_enabled: model.unsubscribeEnabled,
    bounce_tracking_enabled: model.bounceTrackingEnabled,
    sender_reputation_status: model.senderReputationStatus,
  };
}
