export interface EmailEventDto {
  id: string;
  campaign_id: string;
  recipient_email: string;
  recipient_company_id?: string;
  event_type: string;
  occurred_at: string;
}
