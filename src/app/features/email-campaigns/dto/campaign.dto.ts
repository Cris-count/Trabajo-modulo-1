export interface CampaignDto {
  id: string;
  name: string;
  subject: string;
  preview_text: string;
  sender_name: string;
  sender_email: string;
  status: string;
  audience_name: string;
  scheduled_at?: string;
  sent_at?: string;
  created_at: string;
  updated_at: string;
  open_rate?: number;
  click_rate?: number;
  delivered_count?: number;
  opened_count?: number;
  clicked_count?: number;
  bounced_count?: number;
  spam_count?: number;
}
