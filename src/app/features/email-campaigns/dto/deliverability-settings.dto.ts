export interface DeliverabilitySettingsDto {
  domain: string;
  spf_configured: boolean;
  dkim_configured: boolean;
  dmarc_configured: boolean;
  unsubscribe_enabled: boolean;
  bounce_tracking_enabled: boolean;
  sender_reputation_status: string;
}
