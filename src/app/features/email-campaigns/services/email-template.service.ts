import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EMAIL_CAMPAIGNS_API_CONFIG, buildEmailCampaignsApiUrl } from '../config/email-campaigns-api.config';
import { EMAIL_TEMPLATES_MOCK } from '../data/email-templates.mock';
import { EmailTemplateDto } from '../dto/email-template.dto';
import { mapEmailTemplateDtoToModel } from '../mappers/email-template.mapper';
import { EmailTemplate } from '../models/email-template.model';

@Injectable({ providedIn: 'root' })
export class EmailTemplateService {
  private readonly useMockData = EMAIL_CAMPAIGNS_API_CONFIG.useMockData;

  constructor(private readonly http: HttpClient) {}

  getTemplates(): Observable<EmailTemplate[]> {
    if (!this.useMockData) {
      return this.http
        .get<EmailTemplateDto[]>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.templates))
        .pipe(
          map((dtos) => dtos.map(mapEmailTemplateDtoToModel)),
          catchError((error) => {
            console.error('Error loading templates', error);
            return of([]);
          }),
        );
    }

    return of([...EMAIL_TEMPLATES_MOCK]);
  }

  getTemplateById(id: string): Observable<EmailTemplate | undefined> {
    if (!this.useMockData) {
      return this.http
        .get<EmailTemplateDto>(buildEmailCampaignsApiUrl(`${EMAIL_CAMPAIGNS_API_CONFIG.endpoints.templates}/${id}`))
        .pipe(
          map((dto) => mapEmailTemplateDtoToModel(dto)),
          catchError((error) => {
            console.error('Error loading template by id', error);
            return of(undefined);
          }),
        );
    }

    const t = EMAIL_TEMPLATES_MOCK.find((x) => x.id === id);
    return of(t ? { ...t } : undefined);
  }

  getTemplatesByCategory(
    category: EmailTemplate['category'],
  ): Observable<EmailTemplate[]> {
    return this.getTemplates().pipe(
      map((templates) => templates.filter((t) => t.category === category)),
      catchError((error) => {
        console.error('Error filtering templates by category', error);
        return of([]);
      }),
    );
  }

  createTemplate(template: Omit<EmailTemplate, 'id'>): Observable<EmailTemplate> {
    if (!this.useMockData) {
      return this.http
        .post<EmailTemplateDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.templates), template)
        .pipe(
          map((dto) => mapEmailTemplateDtoToModel(dto)),
          catchError((error) => {
            console.error('Error creating template', error);
            return of({
              ...template,
              id: `tpl-${crypto.randomUUID?.() ?? String(Date.now())}`,
            });
          }),
        );
    }

    const created: EmailTemplate = {
      ...template,
      id: `tpl-${crypto.randomUUID?.() ?? String(Date.now())}`,
    };
    return of(created);
  }

  updateTemplate(
    id: string,
    template: Partial<EmailTemplate>,
  ): Observable<EmailTemplate> {
    if (!this.useMockData) {
      return this.http
        .put<EmailTemplateDto>(buildEmailCampaignsApiUrl(`${EMAIL_CAMPAIGNS_API_CONFIG.endpoints.templates}/${id}`), template)
        .pipe(
          map((dto) => mapEmailTemplateDtoToModel(dto)),
          catchError((error) => {
            console.error('Error updating template', error);
            return of({
              id,
              name: template.name ?? 'Untitled template',
              description: template.description ?? '',
              category: template.category ?? 'blank',
              badge: template.badge,
              isDefault: template.isDefault,
            });
          }),
        );
    }

    return this.getTemplateById(id).pipe(
      map((existing) =>
        existing
          ? { ...existing, ...template, id: existing.id }
          : {
              id,
              name: template.name ?? 'Untitled template',
              description: template.description ?? '',
              category: template.category ?? 'blank',
              badge: template.badge,
              isDefault: template.isDefault,
            },
      ),
    );
  }
}
