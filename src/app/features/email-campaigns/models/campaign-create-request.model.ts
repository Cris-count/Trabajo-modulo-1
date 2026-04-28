export interface CampaignCreateRequest {
  name: string;
  subject: string;
  previewText: string;
  senderName: string;
  senderEmail: string;
  templateId: string;
  audienceSegmentIds: string[];
  htmlContent: string;
  imageUrl?: string;
  ctaText?: string;
  ctaUrl?: string;
  scheduledAt?: string;
  trackOpens: boolean;
  trackClicks: boolean;
  enableUtmParams: boolean;
  enableAbTest: boolean;
}
