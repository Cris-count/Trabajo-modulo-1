import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { EMAIL_CAMPAIGNS_API_CONFIG, buildEmailCampaignsApiUrl } from '../config/email-campaigns-api.config';
import { AUDIENCE_SEGMENTS_MOCK } from '../data/audience-segments.mock';
import { AudienceSegmentDto } from '../dto/audience-segment.dto';
import { mapAudienceSegmentDtoToModel } from '../mappers/audience-segment.mapper';
import { AudienceSegment } from '../models/audience-segment.model';

@Injectable({ providedIn: 'root' })
export class AudienceSegmentService {
  private readonly useMockData = EMAIL_CAMPAIGNS_API_CONFIG.useMockData;

  constructor(private readonly http: HttpClient) {}

  getSegments(): Observable<AudienceSegment[]> {
    if (!this.useMockData) {
      return this.http
        .get<AudienceSegmentDto[]>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.audienceSegments))
        .pipe(
          map((dtos) => dtos.map(mapAudienceSegmentDtoToModel)),
          catchError((error) => {
            console.error('Error loading audience segments', error);
            return of([]);
          }),
        );
    }

    return of([...AUDIENCE_SEGMENTS_MOCK]);
  }

  getSegmentById(id: string): Observable<AudienceSegment | undefined> {
    if (!this.useMockData) {
      return this.http
        .get<AudienceSegmentDto>(buildEmailCampaignsApiUrl(`${EMAIL_CAMPAIGNS_API_CONFIG.endpoints.audienceSegments}/${id}`))
        .pipe(
          map((dto) => mapAudienceSegmentDtoToModel(dto)),
          catchError((error) => {
            console.error('Error loading audience segment by id', error);
            return of(undefined);
          }),
        );
    }

    const s = AUDIENCE_SEGMENTS_MOCK.find((x) => x.id === id);
    return of(s ? { ...s } : undefined);
  }

  createSegment(segment: Omit<AudienceSegment, 'id'>): Observable<AudienceSegment> {
    if (!this.useMockData) {
      return this.http
        .post<AudienceSegmentDto>(buildEmailCampaignsApiUrl(EMAIL_CAMPAIGNS_API_CONFIG.endpoints.audienceSegments), segment)
        .pipe(
          map((dto) => mapAudienceSegmentDtoToModel(dto)),
          catchError((error) => {
            console.error('Error creating audience segment', error);
            return of({
              ...segment,
              id: `seg-${crypto.randomUUID?.() ?? String(Date.now())}`,
            });
          }),
        );
    }

    const created: AudienceSegment = {
      ...segment,
      id: `seg-${crypto.randomUUID?.() ?? String(Date.now())}`,
    };
    return of(created);
  }

  getTotalRecipients(segmentIds: string[]): Observable<number> {
    return this.getSegments().pipe(
      map((segments) =>
        segmentIds.reduce((sum, id) => {
          const seg = segments.find((s) => s.id === id);
          return sum + (seg?.contactsCount ?? 0);
        }, 0),
      ),
      catchError((error) => {
        console.error('Error calculating total recipients', error);
        return of(0);
      }),
    );
  }
}
