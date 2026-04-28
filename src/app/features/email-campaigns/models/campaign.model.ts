import { CampaignStatus } from './campaign-status.type';

export interface Campaign {
  id: string;
  name: string;
  subject: string;
  previewText: string;
  senderName: string;
  senderEmail: string;
  status: CampaignStatus;
  audienceName: string;
  scheduledAt?: string;
  sentAt?: string;
  createdAt: string;
  updatedAt: string;
  openRate?: number;
  clickRate?: number;
  deliveredCount?: number;
  openedCount?: number;
  clickedCount?: number;
  bouncedCount?: number;
  spamCount?: number;
}
