import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EMPTY, Observable } from 'rxjs';
import { catchError, take, tap } from 'rxjs/operators';
import { CampaignComposerStateService } from '../../services/campaign-composer-state.service';
import { AudienceSegmentService } from '../../services/audience-segment.service';
import { EmailTemplateService } from '../../services/email-template.service';
import { EmailCampaignService } from '../../services/email-campaign.service';
import { EmailDeliverabilityService } from '../../services/email-deliverability.service';
import { AudienceSegment } from '../../models/audience-segment.model';
import { EmailTemplate } from '../../models/email-template.model';
import { DeliverabilityComposerCheckItem } from '../../services/email-deliverability.service';

const DESIGN_STEP = 2;
const REVIEW_STEP = 3;

const SUBJECT_MIN = 8;
const SUBJECT_MAX = 120;
const PREVIEW_MAX = 160;
const HEADLINE_MAX = 90;
const BODY_MIN = 20;
const BODY_MAX = 800;
const CTA_TEXT_MAX = 40;

interface ComposerStep {
  readonly number: number;
  readonly label: string;
}

type StepCircleClass = 'done' | 'active' | 'todo';

export type ComposerFeedbackType = 'success' | 'warning' | 'error' | 'info';

@Component({
  selector: 'app-email-campaign-composer',
  imports: [CommonModule, FormsModule],
  templateUrl: './email-campaign-composer.component.html',
  styleUrl: './email-campaign-composer.component.scss',
})
export class EmailCampaignComposerComponent implements OnInit {
  private readonly composerState = inject(CampaignComposerStateService);
  private readonly audienceSegmentService = inject(AudienceSegmentService);
  private readonly emailTemplateService = inject(EmailTemplateService);
  private readonly emailCampaignService = inject(EmailCampaignService);
  private readonly emailDeliverabilityService = inject(EmailDeliverabilityService);

  campaignTitle = 'April promotion · 20% off Pro plan';

  readonly steps: readonly ComposerStep[] = [
    { number: 1, label: 'Audience' },
    { number: 2, label: 'Design' },
    { number: 3, label: 'Review' },
    { number: 4, label: 'Send' },
  ];

  currentStep = DESIGN_STEP;

  from = 'ArcGRC Team <hello@arcgrc.io>';
  subject = '🎉 Get 20% off your Pro plan this April — limited time';
  previewText = 'Upgrade your GRC coverage before April 30 and save.';
  selectedTemplateId = '';
  headline = 'Upgrade to Pro — save 20% this April';
  bodyText =
    'Hi [First Name], for a limited time we are offering 20% off any Pro or Enterprise plan upgrade. Unlock unlimited frameworks, advanced AI insights, and priority support.';
  ctaText = 'Claim my discount →';
  ctaUrl = 'https://arcgrc.io/pricing';

  trackOpens = true;
  trackClicks = true;
  enableAbTest = false;
  enableUtmParams = true;

  scheduleDate = 'Apr 30, 9:00 AM';
  timezone = 'EST';

  readonly segments$: Observable<AudienceSegment[]> = this.audienceSegmentService.getSegments().pipe(
    tap((segments) => {
      this.allSegments = segments;
      this.pruneSelectedSegmentIds();
      this.syncSelectedSegmentsToState();
      this.calculateEstimate();
    }),
  );

  readonly templates$: Observable<EmailTemplate[]> = this.emailTemplateService.getTemplates();

  readonly deliverabilityChecklist$: Observable<DeliverabilityComposerCheckItem[]> =
    this.emailDeliverabilityService.getComposerDeliverabilityChecklist();

  selectedSegmentIds: string[] = ['seg-prospects-all', 'seg-clients-basic'];

  estimate: { recipients: number; opens: number; clicks: number } = {
    recipients: 0,
    opens: 0,
    clicks: 0,
  };

  showPreviewNotice = false;

  feedbackMessage: { type: ComposerFeedbackType; text: string } | null = null;

  private allSegments: AudienceSegment[] = [];

  private static readonly FOOTER_PHASE_LABELS: Readonly<Record<number, string>> = {
    1: 'Audience targeting',
    2: 'Design & content',
    3: 'Review',
    4: 'Send',
  };

  ngOnInit(): void {
    const storedStep = this.composerState.getCurrentStep();
    this.currentStep = storedStep > 0 ? storedStep : DESIGN_STEP;
    if (storedStep === 0) {
      this.composerState.setCurrentStep(this.currentStep);
    }

    const selectedTpl = this.composerState.getSelectedTemplate();
    if (selectedTpl) {
      this.selectedTemplateId = selectedTpl.id;
    }

    const existingSegs = this.composerState.getSelectedSegments();
    if (existingSegs.length > 0) {
      this.selectedSegmentIds = existingSegs.map((s) => s.id);
    }
  }

  setFeedback(type: ComposerFeedbackType, text: string): void {
    this.feedbackMessage = { type, text };
  }

  clearFeedback(): void {
    this.feedbackMessage = null;
  }

  getSubjectError(): string | null {
    const s = this.subject.trim();
    if (!s) {
      return 'Subject is required.';
    }
    if (s.length < SUBJECT_MIN) {
      return `Subject must be at least ${SUBJECT_MIN} characters.`;
    }
    if (s.length > SUBJECT_MAX) {
      return `Subject must be at most ${SUBJECT_MAX} characters.`;
    }
    return null;
  }

  getPreviewTextError(): string | null {
    const s = this.previewText.trim();
    if (!s) {
      return 'Preview text is required.';
    }
    if (s.length > PREVIEW_MAX) {
      return `Preview text must be at most ${PREVIEW_MAX} characters.`;
    }
    return null;
  }

  getHeadlineError(): string | null {
    const s = this.headline.trim();
    if (!s) {
      return 'Headline is required.';
    }
    if (s.length > HEADLINE_MAX) {
      return `Headline must be at most ${HEADLINE_MAX} characters.`;
    }
    return null;
  }

  getBodyTextError(): string | null {
    const s = this.bodyText.trim();
    if (!s) {
      return 'Body is required.';
    }
    if (s.length < BODY_MIN) {
      return `Body must be at least ${BODY_MIN} characters.`;
    }
    if (s.length > BODY_MAX) {
      return `Body must be at most ${BODY_MAX} characters.`;
    }
    return null;
  }

  getCtaTextError(): string | null {
    const s = this.ctaText.trim();
    if (!s) {
      return 'CTA text is required.';
    }
    if (s.length > CTA_TEXT_MAX) {
      return `CTA text must be at most ${CTA_TEXT_MAX} characters.`;
    }
    return null;
  }

  getCtaUrlError(): string | null {
    const s = this.ctaUrl.trim();
    if (!s) {
      return 'CTA URL is required.';
    }
    if (!this.isValidHttpUrl(s)) {
      return 'Enter a valid URL starting with http:// or https://';
    }
    return null;
  }

  getTemplateError(): string | null {
    if (!this.selectedTemplateId?.trim()) {
      return 'Select a template before continuing.';
    }
    return null;
  }

  getAudienceError(): string | null {
    if (this.selectedSegmentIds.length < 1) {
      return 'Select at least one audience segment.';
    }
    return null;
  }

  isComposerValid(): boolean {
    return (
      !this.getSubjectError() &&
      !this.getPreviewTextError() &&
      !this.getHeadlineError() &&
      !this.getBodyTextError() &&
      !this.getCtaTextError() &&
      !this.getCtaUrlError() &&
      !this.getTemplateError() &&
      !this.getAudienceError()
    );
  }

  getValidationSummary(): string[] {
    const errs = [
      this.getSubjectError(),
      this.getPreviewTextError(),
      this.getHeadlineError(),
      this.getBodyTextError(),
      this.getCtaTextError(),
      this.getCtaUrlError(),
      this.getTemplateError(),
      this.getAudienceError(),
    ].filter((e): e is string => Boolean(e));
    return errs;
  }

  canSaveDraft(): boolean {
    return this.subject.trim().length > 0 && this.bodyText.trim().length > 0;
  }

  canPreview(): boolean {
    return this.isComposerValid();
  }

  canSendTest(): boolean {
    return (
      !this.getSubjectError() &&
      !this.getBodyTextError() &&
      !this.getCtaUrlError()
    );
  }

  canGoNext(): boolean {
    return this.isComposerValid();
  }

  onTemplateChange(templateId: string): void {
    const id = templateId?.trim() ?? '';
    this.selectedTemplateId = id;

    if (!id) {
      this.composerState.setSelectedTemplate(null);
      return;
    }

    this.emailTemplateService
      .getTemplateById(id)
      .pipe(take(1))
      .subscribe((template) => {
        if (template) {
          this.composerState.setSelectedTemplate(template);
        } else {
          this.selectedTemplateId = '';
          this.composerState.setSelectedTemplate(null);
        }
      });
  }

  toggleSegment(segment: AudienceSegment): void {
    const set = new Set(this.selectedSegmentIds);
    if (set.has(segment.id)) {
      set.delete(segment.id);
    } else {
      set.add(segment.id);
    }
    this.selectedSegmentIds = Array.from(set);
    this.syncSelectedSegmentsToState();
    this.calculateEstimate();
  }

  isSegmentSelected(segmentId: string): boolean {
    return this.selectedSegmentIds.includes(segmentId);
  }

  calculateEstimate(): void {
    const ids = [...this.selectedSegmentIds];
    this.audienceSegmentService
      .getTotalRecipients(ids)
      .pipe(take(1))
      .subscribe((total) => {
        const safe = Number.isFinite(total) ? Math.max(0, total) : 0;
        this.estimate = {
          recipients: safe,
          opens: Math.round(safe * 0.314),
          clicks: Math.round(safe * 0.087),
        };
      });
  }

  sendTestEmail(): void {
    if (!this.canSendTest()) {
      this.setFeedback('warning', 'Fix subject, body, and CTA URL before sending a test.');
      return;
    }
    console.log('Sending test email', {
      subject: this.subject,
      previewText: this.previewText,
      selectedTemplateId: this.selectedTemplateId,
    });
    this.emailCampaignService
      .sendTestEmail('composer-draft', 'qa@arcgrc.io')
      .pipe(
        take(1),
        catchError(() => {
          this.setFeedback('error', 'Test email could not be simulated. Try again.');
          return EMPTY;
        }),
      )
      .subscribe(() => {
        this.setFeedback('success', 'Test email simulated successfully.');
      });
  }

  saveDraft(): void {
    if (!this.canSaveDraft()) {
      this.setFeedback('error', 'Add a subject and body before saving a draft.');
      return;
    }
    const summary = this.getValidationSummary();
    if (summary.length > 0) {
      console.warn('Draft saved with validation issues:', summary);
      this.setFeedback(
        'warning',
        `Draft saved with ${summary.length} open issue(s). Review the checklist before sending.`,
      );
    } else {
      this.setFeedback('success', 'Draft saved.');
    }

    const templateId = this.selectedTemplateId.trim();
    this.composerState.updateDraft({
      name: this.campaignTitle,
      subject: this.subject,
      previewText: this.previewText,
      senderName: 'ArcGRC Team',
      senderEmail: 'hello@arcgrc.io',
      templateId,
      audienceSegmentIds: [...this.selectedSegmentIds],
      htmlContent: this.bodyText,
      ctaText: this.ctaText,
      ctaUrl: this.ctaUrl,
      trackOpens: this.trackOpens,
      trackClicks: this.trackClicks,
      enableUtmParams: this.enableUtmParams,
      enableAbTest: this.enableAbTest,
    });
    console.log('Draft saved');
  }

  previewCampaign(): void {
    if (!this.canPreview()) {
      this.setFeedback('warning', 'Complete all required fields to preview.');
      return;
    }
    console.log('Preview campaign');
    this.showPreviewNotice = true;
    this.setFeedback('info', 'Preview updated with your current draft content.');
  }

  nextStep(): void {
    if (!this.canGoNext()) {
      this.setFeedback('warning', 'Fix validation errors before moving to Review.');
      return;
    }
    this.currentStep = REVIEW_STEP;
    this.composerState.setCurrentStep(REVIEW_STEP);
    this.setFeedback('success', 'Moved to Review. Double-check content before scheduling.');
  }

  getStepClass(stepNumber: number): StepCircleClass {
    if (stepNumber < this.currentStep) {
      return 'done';
    }
    if (stepNumber === this.currentStep) {
      return 'active';
    }
    return 'todo';
  }

  getFormattedNumber(value: number): string {
    return value.toLocaleString('en-US');
  }

  getFooterPhaseLabel(): string {
    return EmailCampaignComposerComponent.FOOTER_PHASE_LABELS[this.currentStep] ?? 'Design & content';
  }

  private isValidHttpUrl(value: string): boolean {
    if (!/^https?:\/\/.+/i.test(value.trim())) {
      return false;
    }
    try {
      const u = new URL(value.trim());
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  }

  private pruneSelectedSegmentIds(): void {
    if (this.allSegments.length === 0) {
      return;
    }
    const valid = new Set(this.allSegments.map((s) => s.id));
    this.selectedSegmentIds = this.selectedSegmentIds.filter((id) => valid.has(id));
  }

  private syncSelectedSegmentsToState(): void {
    const segs = this.allSegments.filter((s) => this.selectedSegmentIds.includes(s.id));
    this.composerState.setSelectedSegments(segs);
  }
}
