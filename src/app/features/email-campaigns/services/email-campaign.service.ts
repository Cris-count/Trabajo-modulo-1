import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EMAIL_CAMPAIGNS_API_CONFIG, buildEmailCampaignsApiUrl } from '../config/email-campaigns-api.config';
import { EMAIL_CAMPAIGNS_MOCK } from '../data/email-campaigns.mock';
import { CampaignDto } from '../dto/campaign.dto';
import { mapCampaignDtoToModel } from '../mappers/campaign.mapper';
import { Campaign } from '../models/campaign.model';
import { CampaignCreateRequest } from '../models/campaign-create-request.model';
import { CampaignStatus } from '../models/campaign-status.type';

@Injectable({ providedIn: 'root' })
export class EmailCampaignService {
  private readonly useMockData = EMAIL_CAMPAIGNS_API_CONFIG.useMockData;

  constructor(private readonly http: HttpClient) {}

  private buildFallbackCampaign(
    id: string,
    status: CampaignStatus,
    overrides: Partial<Campaign> = {},
  ): Campaign {
    const now = new Date().toISOString();
    return {
      id,
      name: 'Untitled campaign',
      subject: '',
      previewText: '',
      senderName: 'Unknown sender',
      senderEmail: 'unknown@example.com',
      status,
      audienceName: 'Multiple segments',
      createdAt: now,
      updatedAt: now,
      ...overrides,
    };
  }

  getCampaigns(): Observable<Campaign[]> {
    if (!this.useMockData) {
      return this.http.get<CampaignDto[]>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaigns)).pipe(
        map((dtos) => dtos.map(mapCampaignDtoToModel)),
        catchError((error) => {
          console.error('Error loading campaigns', error);
          return of([]);
        }),
      );
    }

    return of([...EMAIL_CAMPAIGNS_MOCK]);
  }

  getCampaignById(id: string): Observable<Campaign | undefined> {
    if (!this.useMockData) {
      return this.http
        .get<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignById(id)))
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error loading campaign by id', error);
            return of(undefined);
          }),
        );
    }

    const found = EMAIL_CAMPAIGNS_MOCK.find((c) => c.id === id);
    return of(found ? { ...found } : undefined);
  }

  createCampaign(payload: CampaignCreateRequest): Observable<Campaign> {
    if (!this.useMockData) {
      return this.http
        .post<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaigns), payload)
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error creating campaign', error);
            const now = new Date().toISOString();
            const fallbackCampaign: Campaign = {
              id: `camp-${crypto.randomUUID?.() ?? String(Date.now())}`,
              name: payload.name,
              subject: payload.subject,
              previewText: payload.previewText,
              senderName: payload.senderName,
              senderEmail: payload.senderEmail,
              status: payload.scheduledAt ? 'scheduled' : 'draft',
              audienceName: 'Multiple segments',
              scheduledAt: payload.scheduledAt,
              createdAt: now,
              updatedAt: now,
            };
            return of(fallbackCampaign);
          }),
        );
    }

    const now = new Date().toISOString();
    const created: Campaign = {
      id: `camp-${crypto.randomUUID?.() ?? String(Date.now())}`,
      name: payload.name,
      subject: payload.subject,
      previewText: payload.previewText,
      senderName: payload.senderName,
      senderEmail: payload.senderEmail,
      status: payload.scheduledAt ? 'scheduled' : 'draft',
      audienceName: 'Multiple segments',
      scheduledAt: payload.scheduledAt,
      createdAt: now,
      updatedAt: now,
    };
    return of(created);
  }

  updateCampaign(
    id: string,
    payload: Partial<CampaignCreateRequest>,
  ): Observable<Campaign> {
    if (!this.useMockData) {
      return this.http
        .put<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignById(id)), payload)
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error updating campaign', error);
            return of(
              this.buildFallbackCampaign(id, payload.scheduledAt ? 'scheduled' : 'draft', {
                name: payload.name ?? 'Untitled campaign',
                subject: payload.subject ?? '',
                previewText: payload.previewText ?? '',
                senderName: payload.senderName ?? 'Unknown sender',
                senderEmail: payload.senderEmail ?? 'unknown@example.com',
                scheduledAt: payload.scheduledAt,
              }),
            );
          }),
        );
    }

    return this.getCampaignById(id).pipe(
      map((existing) => {
        if (!existing) {
          return this.buildFallbackCampaign(id, payload.scheduledAt ? 'scheduled' : 'draft', {
            name: payload.name ?? 'Untitled campaign',
            subject: payload.subject ?? '',
            previewText: payload.previewText ?? '',
            senderName: payload.senderName ?? 'Unknown sender',
            senderEmail: payload.senderEmail ?? 'unknown@example.com',
            scheduledAt: payload.scheduledAt,
          });
        }
        const now = new Date().toISOString();
        return {
          ...existing,
          name: payload.name ?? existing.name,
          subject: payload.subject ?? existing.subject,
          previewText: payload.previewText ?? existing.previewText,
          senderName: payload.senderName ?? existing.senderName,
          senderEmail: payload.senderEmail ?? existing.senderEmail,
          scheduledAt: payload.scheduledAt ?? existing.scheduledAt,
          updatedAt: now,
        };
      }),
    );
  }

  deleteCampaign(_id: string): Observable<boolean> {
    if (!this.useMockData) {
      return this.http
        .delete<void>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignById(_id)))
        .pipe(
          map(() => true),
          catchError((error) => {
            console.error('Error deleting campaign', error);
            return of(false);
          }),
        );
    }

    return of(true);
  }

  scheduleCampaign(id: string, scheduledAt: string): Observable<Campaign> {
    if (!this.useMockData) {
      return this.http
        .post<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignSchedule(id)), {
          scheduled_at: scheduledAt,
        })
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error scheduling campaign', error);
            return of(this.buildFallbackCampaign(id, 'scheduled', { scheduledAt }));
          }),
        );
    }

    return this.getCampaignById(id).pipe(
      map((c) =>
        c
          ? {
              ...c,
              status: 'scheduled' as const,
              scheduledAt,
              updatedAt: new Date().toISOString(),
            }
          : this.buildFallbackCampaign(id, 'scheduled', { scheduledAt }),
      ),
    );
  }

  sendTestEmail(id: string, testEmail: string): Observable<boolean> {
    if (!this.useMockData) {
      return this.http
        .post<void>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignSendTest(id)), {
          test_email: testEmail,
        })
        .pipe(
          map(() => true),
          catchError((error) => {
            console.error('Error sending test email', error);
            return of(false);
          }),
        );
    }

    return of(true);
  }

  pauseCampaign(id: string): Observable<Campaign> {
    if (!this.useMockData) {
      return this.http
        .post<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignPause(id)), {})
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error pausing campaign', error);
            return of(this.buildFallbackCampaign(id, 'paused'));
          }),
        );
    }

    return this.getCampaignById(id).pipe(
      map((c) =>
        c
          ? { ...c, status: 'paused' as const, updatedAt: new Date().toISOString() }
          : this.buildFallbackCampaign(id, 'paused'),
      ),
    );
  }

  resumeCampaign(id: string): Observable<Campaign> {
    if (!this.useMockData) {
      return this.http
        .post<CampaignDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.campaignResume(id)), {})
        .pipe(
          map((dto) => mapCampaignDtoToModel(dto)),
          catchError((error) => {
            console.error('Error resuming campaign', error);
            return of(this.buildFallbackCampaign(id, 'active'));
          }),
        );
    }

    return this.getCampaignById(id).pipe(
      map((c) =>
        c
          ? { ...c, status: 'active' as const, updatedAt: new Date().toISOString() }
          : this.buildFallbackCampaign(id, 'active'),
      ),
    );
  }
}
