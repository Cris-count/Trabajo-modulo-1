import { CampaignDto } from '../dto/campaign.dto';
import { Campaign } from '../models/campaign.model';
import { CampaignStatus } from '../models/campaign-status.type';

const allowedStatuses: CampaignStatus[] = ['sent', 'draft', 'scheduled', 'active', 'paused', 'failed'];

function normalizeStatus(status: string): CampaignStatus {
  return allowedStatuses.includes(status as CampaignStatus) ? (status as CampaignStatus) : 'draft';
}

export function mapCampaignDtoToModel(dto: CampaignDto): Campaign {
  return {
    id: dto.id,
    name: dto.name,
    subject: dto.subject,
    previewText: dto.preview_text,
    senderName: dto.sender_name,
    senderEmail: dto.sender_email,
    status: normalizeStatus(dto.status),
    audienceName: dto.audience_name,
    scheduledAt: dto.scheduled_at,
    sentAt: dto.sent_at,
    createdAt: dto.created_at,
    updatedAt: dto.updated_at,
    openRate: dto.open_rate,
    clickRate: dto.click_rate,
    deliveredCount: dto.delivered_count,
    openedCount: dto.opened_count,
    clickedCount: dto.clicked_count,
    bouncedCount: dto.bounced_count,
    spamCount: dto.spam_count,
  };
}

export function mapCampaignModelToDto(model: Campaign): CampaignDto {
  return {
    id: model.id,
    name: model.name,
    subject: model.subject,
    preview_text: model.previewText,
    sender_name: model.senderName,
    sender_email: model.senderEmail,
    status: model.status,
    audience_name: model.audienceName,
    scheduled_at: model.scheduledAt,
    sent_at: model.sentAt,
    created_at: model.createdAt,
    updated_at: model.updatedAt,
    open_rate: model.openRate,
    click_rate: model.clickRate,
    delivered_count: model.deliveredCount,
    opened_count: model.openedCount,
    clicked_count: model.clickedCount,
    bounced_count: model.bouncedCount,
    spam_count: model.spamCount,
  };
}
