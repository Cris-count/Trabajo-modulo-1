import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EMAIL_CAMPAIGNS_API_CONFIG, buildEmailCampaignsApiUrl } from '../config/email-campaigns-api.config';
import {
  CAMPAIGN_METRICS_MOCK,
  EMAIL_EVENTS_MOCK,
} from '../data/campaign-metrics.mock';
import { EMAIL_CAMPAIGNS_MOCK } from '../data/email-campaigns.mock';
import { CampaignMetricDto } from '../dto/campaign-metric.dto';
import { EmailEventDto } from '../dto/email-event.dto';
import { mapCampaignMetricDtoToModel } from '../mappers/campaign-metric.mapper';
import { mapEmailEventDtoToModel } from '../mappers/email-event.mapper';
import { CampaignMetric } from '../models/campaign-metric.model';
import { EmailEvent } from '../models/email-event.model';

@Injectable({ providedIn: 'root' })
export class CampaignMetricsService {
  private readonly useMockData = EMAIL_CAMPAIGNS_API_CONFIG.useMockData;

  constructor(private readonly http: HttpClient) {}

  getOverviewMetrics(): Observable<CampaignMetric[]> {
    if (!this.useMockData) {
      return this.http
        .get<CampaignMetricDto[]>(buildEmailCampaignsApiUrl(`${EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaigns}/metrics`))
        .pipe(
          map((dtos) => dtos.map(mapCampaignMetricDtoToModel)),
          catchError((error) => {
            console.error('Error loading overview metrics', error);
            return of([]);
          }),
        );
    }

    return of([...CAMPAIGN_METRICS_MOCK]);
  }

  getCampaignMetrics(campaignId: string): Observable<CampaignMetric[]> {
    if (!this.useMockData) {
      return this.http
        .get<CampaignMetricDto[]>(buildEmailCampaignsApiUrl(`${EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaigns}/${campaignId}/metrics`))
        .pipe(
          map((dtos) => dtos.map(mapCampaignMetricDtoToModel)),
          catchError((error) => {
            console.error('Error loading campaign metrics', error);
            return of([]);
          }),
        );
    }

    const campaign = EMAIL_CAMPAIGNS_MOCK.find((c) => c.id === campaignId);
    if (!campaign) {
      return of([]);
    }
    const metrics: CampaignMetric[] = [];
    if (campaign.deliveredCount != null) {
      metrics.push({
        id: `${campaignId}-delivered`,
        label: 'Delivered',
        value: String(campaign.deliveredCount),
        delta: '—',
        trend: 'stable',
      });
    }
    if (campaign.openRate != null) {
      metrics.push({
        id: `${campaignId}-open`,
        label: 'Open rate',
        value: `${campaign.openRate}%`,
        delta: '—',
        trend: 'stable',
      });
    }
    if (campaign.clickRate != null) {
      metrics.push({
        id: `${campaignId}-click`,
        label: 'Click rate',
        value: `${campaign.clickRate}%`,
        delta: '—',
        trend: 'stable',
      });
    }
    return of(metrics);
  }

  getCampaignEvents(campaignId: string): Observable<EmailEvent[]> {
    if (!this.useMockData) {
      return this.http
        .get<EmailEventDto[]>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignEvents(campaignId)))
        .pipe(
          map((dtos) => dtos.map(mapEmailEventDtoToModel)),
          catchError((error) => {
            console.error('Error loading campaign events', error);
            return of([]);
          }),
        );
    }

    return of(
      EMAIL_EVENTS_MOCK.filter((e) => e.campaignId === campaignId).map((e) => ({
        ...e,
      })),
    );
  }

  calculateOpenRate(opened: number, delivered: number): Observable<number> {
    if (delivered <= 0) {
      return of(0);
    }
    return of((100 * opened) / delivered);
  }

  calculateClickRate(clicked: number, delivered: number): Observable<number> {
    if (delivered <= 0) {
      return of(0);
    }
    return of((100 * clicked) / delivered);
  }

  calculateBounceRate(bounced: number, sent: number): Observable<number> {
    if (sent <= 0) {
      return of(0);
    }
    return of((100 * bounced) / sent);
  }

  calculateSpamRate(spam: number, delivered: number): Observable<number> {
    if (delivered <= 0) {
      return of(0);
    }
    return of((100 * spam) / delivered);
  }
}
