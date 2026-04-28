import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CampaignCreateRequest } from '../models/campaign-create-request.model';
import { EmailTemplate } from '../models/email-template.model';
import { AudienceSegment } from '../models/audience-segment.model';

const initialDraft: Partial<CampaignCreateRequest> = {};

@Injectable({ providedIn: 'root' })
export class CampaignComposerStateService {
  private readonly selectedTemplateSubject = new BehaviorSubject<EmailTemplate | null>(
    null,
  );
  private readonly selectedSegmentsSubject = new BehaviorSubject<AudienceSegment[]>([]);
  /** `0` means unset; the composer treats `0` as “use default design step”. */
  private readonly currentStepSubject = new BehaviorSubject<number>(0);
  private readonly draftSubject = new BehaviorSubject<Partial<CampaignCreateRequest>>(
    { ...initialDraft },
  );

  readonly selectedTemplate$ = this.selectedTemplateSubject.asObservable();
  readonly selectedSegments$ = this.selectedSegmentsSubject.asObservable();
  readonly currentStep$ = this.currentStepSubject.asObservable();
  readonly draft$ = this.draftSubject.asObservable();

  setSelectedTemplate(template: EmailTemplate | null): void {
    this.selectedTemplateSubject.next(template);
  }

  getSelectedTemplate(): EmailTemplate | null {
    return this.selectedTemplateSubject.getValue();
  }

  setSelectedSegments(segments: AudienceSegment[]): void {
    this.selectedSegmentsSubject.next([...segments]);
  }

  getSelectedSegments(): AudienceSegment[] {
    return [...this.selectedSegmentsSubject.getValue()];
  }

  setCurrentStep(step: number): void {
    this.currentStepSubject.next(step);
  }

  getCurrentStep(): number {
    return this.currentStepSubject.getValue();
  }

  updateDraft(payload: Partial<CampaignCreateRequest>): void {
    this.draftSubject.next({
      ...this.draftSubject.getValue(),
      ...payload,
    });
  }

  getDraft(): Partial<CampaignCreateRequest> {
    return { ...this.draftSubject.getValue() };
  }

  resetComposer(): void {
    this.selectedTemplateSubject.next(null);
    this.selectedSegmentsSubject.next([]);
    this.currentStepSubject.next(0);
    this.draftSubject.next({ ...initialDraft });
  }
}
