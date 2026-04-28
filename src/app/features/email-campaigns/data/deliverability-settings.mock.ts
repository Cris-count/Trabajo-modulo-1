import { DeliverabilitySettings } from '../models/deliverability-settings.model';

export const DELIVERABILITY_SETTINGS_MOCK: DeliverabilitySettings = {
  domain: 'arcgrc.io',
  spfConfigured: true,
  dkimConfigured: true,
  dmarcConfigured: false,
  unsubscribeEnabled: true,
  bounceTrackingEnabled: true,
  senderReputationStatus: 'good',
};
