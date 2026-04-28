import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EMAIL_CAMPAIGNS_API_CONFIG, buildEmailCampaignsApiUrl } from '../config/email-campaigns-api.config';
import { DELIVERABILITY_SETTINGS_MOCK } from '../data/deliverability-settings.mock';
import { DeliverabilitySettingsDto } from '../dto/deliverability-settings.dto';
import { mapDeliverabilitySettingsDtoToModel } from '../mappers/deliverability-settings.mapper';
import { DeliverabilitySettings } from '../models/deliverability-settings.model';

export interface DeliverabilityChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

/** Richer rows for composer UI (label + short description + pass/fail). */
export interface DeliverabilityComposerCheckItem {
  id: string;
  label: string;
  description: string;
  completed: boolean;
}

@Injectable({ providedIn: 'root' })
export class EmailDeliverabilityService {
  private readonly useMockData = EMAIL_CAMPAIGNS_API_CONFIG.useMockData;

  constructor(private readonly http: HttpClient) {}

  getDeliverabilitySettings(): Observable<DeliverabilitySettings> {
    if (!this.useMockData) {
      return this.http
        .get<DeliverabilitySettingsDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.deliverability))
        .pipe(
          map((dto) => mapDeliverabilitySettingsDtoToModel(dto)),
          catchError((error) => {
            console.error('Error loading deliverability settings', error);
            return of({ ...DELIVERABILITY_SETTINGS_MOCK });
          }),
        );
    }

    return of({ ...DELIVERABILITY_SETTINGS_MOCK });
  }

  validateDomain(domain: string): Observable<{ valid: boolean; message?: string }> {
    const trimmed = domain.trim().toLowerCase();
    const valid = /^[a-z0-9.-]+\.[a-z]{2,}$/i.test(trimmed);
    return of(
      valid
        ? { valid: true }
        : { valid: false, message: 'Domain must look like example.com' },
    );
  }

  getDeliverabilityChecklist(): Observable<DeliverabilityChecklistItem[]> {
    return this.getDeliverabilitySettings().pipe(
      map((s) => [
        { id: 'spf', label: 'SPF record published', done: s.spfConfigured },
        { id: 'dkim', label: 'DKIM signing enabled', done: s.dkimConfigured },
        { id: 'dmarc', label: 'DMARC policy configured', done: s.dmarcConfigured },
        { id: 'unsub', label: 'List-unsubscribe enabled', done: s.unsubscribeEnabled },
        { id: 'bounce', label: 'Bounce tracking enabled', done: s.bounceTrackingEnabled },
      ]),
      catchError((error) => {
        console.error('Error building deliverability checklist', error);
        return of([]);
      }),
    );
  }

  /**
   * Checklist for campaign composer (informational only; driven by mock settings).
   */
  getComposerDeliverabilityChecklist(): Observable<DeliverabilityComposerCheckItem[]> {
    return this.getDeliverabilitySettings().pipe(
      map((s) => {
        const domain = s.domain?.trim() ?? '';
        const domainVerified = Boolean(domain) && s.spfConfigured && s.dkimConfigured;
        const reputationGood = s.senderReputationStatus === 'good';

        return [
          {
            id: 'domain',
            label: 'Corporate domain verified',
            description: domain
              ? `Workspace sending domain ${domain} is configured with baseline auth.`
              : 'Add and verify a corporate sending domain.',
            completed: domainVerified,
          },
          {
            id: 'spf',
            label: 'SPF configured',
            description: 'SPF authorizes ArcGRC mail servers to send on your behalf.',
            completed: s.spfConfigured,
          },
          {
            id: 'dkim',
            label: 'DKIM configured',
            description: 'DKIM signs messages so receivers can validate authenticity.',
            completed: s.dkimConfigured,
          },
          {
            id: 'dmarc',
            label: 'DMARC configured',
            description: 'DMARC aligns SPF/DKIM and defines how to handle failures.',
            completed: s.dmarcConfigured,
          },
          {
            id: 'unsubscribe',
            label: 'Unsubscribe link enabled',
            description: 'List-unsubscribe headers and footer links support compliance.',
            completed: s.unsubscribeEnabled,
          },
          {
            id: 'bounce',
            label: 'Bounce tracking enabled',
            description: 'Hard/soft bounces are tracked to protect list hygiene.',
            completed: s.bounceTrackingEnabled,
          },
          {
            id: 'reputation',
            label: 'Sender reputation',
            description: 'Signals from providers currently rate this sender as healthy.',
            completed: reputationGood,
          },
        ];
      }),
      catchError((error) => {
        console.error('Error building composer deliverability checklist', error);
        return of([]);
      }),
    );
  }
}
