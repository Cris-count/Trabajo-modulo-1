import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin } from 'rxjs';
import { take } from 'rxjs/operators';
import { SuperadminTopbarComponent } from '../../components/superadmin-topbar/superadmin-topbar.component';
import { SuperadminSidebarComponent } from '../../components/superadmin-sidebar/superadmin-sidebar.component';
import { EmailCampaignsToolbarComponent } from '../../components/email-campaigns-toolbar/email-campaigns-toolbar.component';
import { EmailCampaignsKpiRowComponent } from '../../components/email-campaigns-kpi-row/email-campaigns-kpi-row.component';
import { EmailCampaignsRecentCardComponent } from '../../components/email-campaigns-recent-card/email-campaigns-recent-card.component';
import { EmailCampaignsTemplatesCardComponent } from '../../components/email-campaigns-templates-card/email-campaigns-templates-card.component';
import { EmailCampaignComposerComponent } from '../../components/email-campaign-composer/email-campaign-composer.component';
import { EmailCampaignService } from '../../services/email-campaign.service';
import { EmailTemplateService } from '../../services/email-template.service';
import { CampaignMetricsService } from '../../services/campaign-metrics.service';
import { AudienceSegmentService } from '../../services/audience-segment.service';
import { EmailDeliverabilityService } from '../../services/email-deliverability.service';
import { CampaignComposerStateService } from '../../services/campaign-composer-state.service';
import { EmailCampaignsTab } from '../../models/email-campaigns-tab.type';
import { Campaign } from '../../models/campaign.model';
import { CampaignStatus } from '../../models/campaign-status.type';
import { EmailTemplate } from '../../models/email-template.model';
import { AudienceSegment } from '../../models/audience-segment.model';
import { EmailEvent } from '../../models/email-event.model';
import { DeliverabilitySettings } from '../../models/deliverability-settings.model';
import { CampaignMetric } from '../../models/campaign-metric.model';

/** Mock campaign id with sample events (see `EMAIL_EVENTS_MOCK`). */
const ANALYTICS_EVENTS_CAMPAIGN_ID = 'camp-q1-grc-2026';

export type PageFeedbackType = 'success' | 'info' | 'warning' | 'error';

@Component({
  selector: 'app-email-campaigns-page',
  imports: [
    CommonModule,
    SuperadminTopbarComponent,
    SuperadminSidebarComponent,
    EmailCampaignsToolbarComponent,
    EmailCampaignsKpiRowComponent,
    EmailCampaignsRecentCardComponent,
    EmailCampaignsTemplatesCardComponent,
    EmailCampaignComposerComponent,
  ],
  templateUrl: './email-campaigns-page.component.html',
  styleUrl: './email-campaigns-page.component.scss',
})
export class EmailCampaignsPageComponent {
  private readonly emailCampaignService = inject(EmailCampaignService);
  private readonly emailTemplateService = inject(EmailTemplateService);
  private readonly campaignMetricsService = inject(CampaignMetricsService);
  private readonly audienceSegmentService = inject(AudienceSegmentService);
  private readonly emailDeliverabilityService = inject(EmailDeliverabilityService);
  private readonly composerState = inject(CampaignComposerStateService);

  activeTab: EmailCampaignsTab = 'Overview';

  pageFeedback: { type: PageFeedbackType; text: string } | null = null;

  campaigns: Campaign[] | null = null;
  campaignsLoading = false;
  campaignsError: string | null = null;

  templatesLibrary: EmailTemplate[] | null = null;
  templatesLoading = false;
  templatesError: string | null = null;

  audienceSegments: AudienceSegment[] | null = null;
  audienceLoading = false;
  audienceError: string | null = null;

  analyticsMetrics: CampaignMetric[] | null = null;
  analyticsEvents: EmailEvent[] | null = null;
  analyticsLoading = false;
  analyticsError: string | null = null;

  readonly deliverabilitySettings$ = this.emailDeliverabilityService.getDeliverabilitySettings();
  readonly deliverabilityChecklist$ =
    this.emailDeliverabilityService.getComposerDeliverabilityChecklist();

  onToolbarTabChange(tab: EmailCampaignsTab): void {
    this.activeTab = tab;
    if (tab === 'Campaigns') {
      this.ensureCampaignsLoaded();
    } else if (tab === 'Templates') {
      this.ensureTemplatesLoaded();
    } else if (tab === 'Audience') {
      this.ensureAudienceLoaded();
    } else if (tab === 'Analytics') {
      this.ensureAnalyticsLoaded();
    }
  }

  clearPageFeedback(): void {
    this.pageFeedback = null;
  }

  useTemplate(template: EmailTemplate): void {
    this.composerState.setSelectedTemplate(template);
    this.activeTab = 'Overview';
    this.setPageFeedback('success', `Template “${template.name}” selected. Switched to Overview.`);
    console.log('Use template', template.id, template.name);
  }

  totalContacts(segments: AudienceSegment[]): number {
    return segments.reduce((sum, s) => sum + (s.contactsCount ?? 0), 0);
  }

  formatSentScheduled(campaign: Campaign): string {
    if (campaign.status === 'sent' && campaign.sentAt) {
      return `Sent ${this.formatShortDate(campaign.sentAt)}`;
    }
    if (campaign.status === 'scheduled' && campaign.scheduledAt) {
      return `Scheduled ${this.formatShortDate(campaign.scheduledAt)}`;
    }
    return '—';
  }

  formatRate(value: number | undefined): string {
    return value != null ? `${value.toFixed(1)}%` : '—';
  }

  onCampaignView(campaign: Campaign): void {
    console.log('View campaign', campaign.id);
    this.setPageFeedback('info', 'Opening campaign preview…');
  }

  onCampaignDuplicate(campaign: Campaign): void {
    console.log('Duplicate campaign', campaign.id);
    this.setPageFeedback('success', 'Campaign duplicated locally.');
  }

  onCampaignPause(campaign: Campaign): void {
    console.log('Pause campaign', campaign.id);
    this.setPageFeedback('warning', 'Campaign pause simulated.');
  }

  onCampaignResume(campaign: Campaign): void {
    console.log('Resume campaign', campaign.id);
    this.setPageFeedback('success', 'Campaign resume simulated.');
  }

  showPause(campaign: Campaign): boolean {
    return campaign.status === 'active' || campaign.status === 'scheduled';
  }

  showResume(campaign: Campaign): boolean {
    return campaign.status === 'paused';
  }

  statusPillClass(status: CampaignStatus): string {
    return status;
  }

  formatEventType(type: EmailEvent['eventType']): string {
    return type.replace(/-/g, ' ');
  }

  reputationClass(status: DeliverabilitySettings['senderReputationStatus']): 'ok' | 'warn' | 'bad' {
    if (status === 'good') {
      return 'ok';
    }
    if (status === 'bad') {
      return 'bad';
    }
    return 'warn';
  }

  private setPageFeedback(type: PageFeedbackType, text: string): void {
    this.pageFeedback = { type, text };
  }

  private ensureCampaignsLoaded(): void {
    if (this.campaigns !== null || this.campaignsLoading) {
      return;
    }
    this.campaignsLoading = true;
    this.campaignsError = null;
    this.emailCampaignService.getCampaigns().pipe(take(1)).subscribe({
      next: (data) => {
        this.campaigns = data;
        this.campaignsLoading = false;
      },
      error: () => {
        this.campaignsError = 'Could not load campaigns. Try again later.';
        this.campaignsLoading = false;
      },
    });
  }

  private ensureTemplatesLoaded(): void {
    if (this.templatesLibrary !== null || this.templatesLoading) {
      return;
    }
    this.templatesLoading = true;
    this.templatesError = null;
    this.emailTemplateService.getTemplates().pipe(take(1)).subscribe({
      next: (data) => {
        this.templatesLibrary = data;
        this.templatesLoading = false;
      },
      error: () => {
        this.templatesError = 'Could not load templates. Try again later.';
        this.templatesLoading = false;
      },
    });
  }

  private ensureAudienceLoaded(): void {
    if (this.audienceSegments !== null || this.audienceLoading) {
      return;
    }
    this.audienceLoading = true;
    this.audienceError = null;
    this.audienceSegmentService.getSegments().pipe(take(1)).subscribe({
      next: (data) => {
        this.audienceSegments = data;
        this.audienceLoading = false;
      },
      error: () => {
        this.audienceError = 'Could not load audience segments. Try again later.';
        this.audienceLoading = false;
      },
    });
  }

  private ensureAnalyticsLoaded(): void {
    if (this.analyticsMetrics !== null || this.analyticsLoading) {
      return;
    }
    this.analyticsLoading = true;
    this.analyticsError = null;
    forkJoin({
      metrics: this.campaignMetricsService.getOverviewMetrics(),
      events: this.campaignMetricsService.getCampaignEvents(ANALYTICS_EVENTS_CAMPAIGN_ID),
    })
      .pipe(take(1))
      .subscribe({
        next: ({ metrics, events }) => {
          this.analyticsMetrics = metrics;
          this.analyticsEvents = events;
          this.analyticsLoading = false;
        },
        error: () => {
          this.analyticsError = 'Could not load analytics. Try again later.';
          this.analyticsLoading = false;
        },
      });
  }

  private formatShortDate(iso: string): string {
    return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
}
