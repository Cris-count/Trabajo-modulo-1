import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { EmailCampaignService } from '../../services/email-campaign.service';
import { Campaign } from '../../models/campaign.model';
import { CampaignStatus } from '../../models/campaign-status.type';

@Component({
  selector: 'app-email-campaigns-recent-card',
  imports: [AsyncPipe, NgFor, NgIf],
  templateUrl: './email-campaigns-recent-card.component.html',
  styles: [
    `
      .recent-card {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        padding: 18px 18px 6px;
      }

      .recent-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 4px;
        flex-wrap: wrap;
      }

      .recent-header h2 {
        margin: 0 0 4px;
        font-size: 1rem;
        font-weight: 600;
        color: #111827;
        letter-spacing: -0.02em;
      }

      .recent-header p {
        margin: 0;
        font-size: 0.8125rem;
        color: #6b7280;
      }

      .btn-view {
        padding: 8px 14px;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #374151;
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
        flex-shrink: 0;
      }

      .btn-view:hover {
        background: #f8fafc;
        border-color: #d1d5db;
      }

      .rate-group {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-shrink: 0;
      }

      .campaign-row {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px 0;
        border-bottom: 1px solid #e5e7eb;
      }

      .campaign-row:last-child {
        border-bottom: none;
      }

      .row-mark {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        flex-shrink: 0;
        border: 1px solid #e5e7eb;
        background: #f8fafc;
      }

      .row-main {
        min-width: 0;
        flex: 1;
      }

      .row-name {
        margin: 0;
        font-size: 0.8125rem;
        font-weight: 600;
        color: #111827;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .row-meta {
        margin: 3px 0 0;
        font-size: 0.75rem;
        color: #6b7280;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .status-badge {
        flex-shrink: 0;
        padding: 4px 9px;
        font-size: 0.6875rem;
        font-weight: 600;
        border-radius: 6px;
        text-transform: capitalize;
        white-space: nowrap;
      }

      .status-badge.badge-sent {
        color: #3b6d11;
        background: #eaf3de;
        border: 1px solid #c5d9a8;
      }

      .status-badge.badge-scheduled {
        color: #185fa5;
        background: #e6f1fb;
        border: 1px solid #9ec5e8;
      }

      .status-badge.badge-draft {
        color: #4b5563;
        background: #f3f4f6;
        border: 1px solid #e5e7eb;
      }

      .status-badge.badge-active {
        color: #633806;
        background: #faeeda;
        border: 1px solid #ef9f27;
      }

      .status-badge.badge-failed {
        color: #a32d2d;
        background: #fcebeb;
        border: 1px solid #e8a0a0;
      }

      .status-badge.badge-paused {
        color: #534ab7;
        background: #eeedfe;
        border: 1px solid #c4c0f0;
      }

      .rate-block {
        flex-shrink: 0;
        text-align: right;
        min-width: 52px;
      }

      .rate-block strong {
        display: block;
        font-size: 0.8125rem;
        font-weight: 600;
        color: #111827;
      }

      .rate-block span {
        font-size: 0.6875rem;
        color: #6b7280;
      }

      @media (max-width: 640px) {
        .campaign-row {
          flex-wrap: wrap;
        }

        .rate-group {
          display: flex;
          gap: 16px;
          width: 100%;
          justify-content: flex-end;
          padding-left: 48px;
        }
      }
    `,
  ],
})
export class EmailCampaignsRecentCardComponent {
  private readonly emailCampaignService = inject(EmailCampaignService);

  readonly campaigns$ = this.emailCampaignService.getCampaigns();

  getStatusLabel(status: CampaignStatus): string {
    const map: Record<CampaignStatus, string> = {
      sent: 'Sent',
      scheduled: 'Scheduled',
      draft: 'Draft',
      active: 'Active',
      paused: 'Paused',
      failed: 'Failed',
    };
    return map[status] ?? status;
  }

  getStatusClass(status: CampaignStatus): string {
    return `status-badge badge-${status}`;
  }

  getCampaignMeta(campaign: Campaign): string {
    if (campaign.status === 'sent' && campaign.sentAt) {
      return `Sent ${this.formatMonthDay(campaign.sentAt)} · ${campaign.audienceName}`;
    }
    if (campaign.status === 'scheduled' && campaign.scheduledAt) {
      return `Scheduled ${this.formatMonthDay(campaign.scheduledAt)} · ${campaign.audienceName}`;
    }
    if (campaign.status === 'draft') {
      return `Draft · Last edited ${this.relativeEditLabel(campaign.updatedAt)}`;
    }
    if (campaign.status === 'active') {
      return `Active · ${campaign.audienceName}`;
    }
    if (campaign.status === 'paused') {
      return `Paused · ${campaign.audienceName}`;
    }
    if (campaign.status === 'failed') {
      return `Failed · ${campaign.audienceName}`;
    }
    return campaign.audienceName;
  }

  formatOpen(campaign: Campaign): string {
    return campaign.openRate != null ? `${campaign.openRate.toFixed(1)}%` : '—';
  }

  formatClick(campaign: Campaign): string {
    return campaign.clickRate != null ? `${campaign.clickRate.toFixed(1)}%` : '—';
  }

  onViewAll(): void {
    console.log('View all campaigns');
  }

  private formatMonthDay(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  private relativeEditLabel(updatedAt: string): string {
    const d = new Date(updatedAt);
    const now = new Date();
    if (
      d.getFullYear() === now.getFullYear() &&
      d.getMonth() === now.getMonth() &&
      d.getDate() === now.getDate()
    ) {
      return 'today';
    }
    return this.formatMonthDay(updatedAt);
  }
}
