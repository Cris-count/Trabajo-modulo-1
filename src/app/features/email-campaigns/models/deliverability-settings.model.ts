export interface DeliverabilitySettings {
  domain: string;
  spfConfigured: boolean;
  dkimConfigured: boolean;
  dmarcConfigured: boolean;
  unsubscribeEnabled: boolean;
  bounceTrackingEnabled: boolean;
  senderReputationStatus: 'good' | 'warning' | 'bad' | 'unknown';
}
