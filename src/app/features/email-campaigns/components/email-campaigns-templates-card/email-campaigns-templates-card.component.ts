import { Component, OnInit, inject } from '@angular/core';
import {
  AsyncPipe,
  NgFor,
  NgIf,
  NgSwitch,
  NgSwitchCase,
  NgSwitchDefault,
} from '@angular/common';
import { EmailTemplateService } from '../../services/email-template.service';
import { CampaignComposerStateService } from '../../services/campaign-composer-state.service';
import { EmailTemplate } from '../../models/email-template.model';

@Component({
  selector: 'app-email-campaigns-templates-card',
  imports: [AsyncPipe, NgFor, NgIf, NgSwitch, NgSwitchCase, NgSwitchDefault],
  templateUrl: './email-campaigns-templates-card.component.html',
  styles: [
    `
      .templates-card {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        padding: 18px 18px 16px;
      }

      .templates-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
        flex-wrap: wrap;
      }

      .templates-header h2 {
        margin: 0 0 4px;
        font-size: 1rem;
        font-weight: 600;
        color: #111827;
        letter-spacing: -0.02em;
      }

      .templates-header p {
        margin: 0;
        font-size: 0.8125rem;
        color: #6b7280;
      }

      .btn-new {
        padding: 8px 14px;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #185fa5;
        background: #e6f1fb;
        border: 1px solid #9ec5e8;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease;
        flex-shrink: 0;
      }

      .btn-new:hover {
        background: #d4e8f7;
        border-color: #185fa5;
      }

      .tpl-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .tpl-card {
        position: relative;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        text-align: left;
        padding: 0;
        margin: 0;
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        background: #ffffff;
        cursor: pointer;
        transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
      }

      .tpl-card:hover {
        border-color: #9ec5e8;
        box-shadow: 0 1px 3px rgba(17, 24, 39, 0.06);
      }

      .tpl-card.selected {
        border-color: #185fa5;
        background: #f5faff;
        box-shadow: 0 0 0 1px #185fa5 inset;
      }

      .thumb {
        height: 96px;
        padding: 10px 10px 8px;
        border-bottom: 1px solid #e5e7eb;
        background: #fafafa;
      }

      .tpl-card.selected .thumb {
        background: #e6f1fb;
      }

      .thumb-hero {
        height: 22px;
        border-radius: 6px;
        margin-bottom: 8px;
      }

      .thumb-line {
        height: 5px;
        border-radius: 3px;
        background: #e5e7eb;
        margin-bottom: 5px;
      }

      .thumb-line.narrow {
        width: 72%;
      }

      .thumb-line.wide {
        width: 92%;
      }

      .thumb-cta {
        height: 14px;
        width: 42%;
        border-radius: 5px;
        margin-top: 6px;
      }

      .thumb-split {
        display: flex;
        gap: 6px;
        height: 100%;
      }

      .thumb-split-col {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 5px;
        min-width: 0;
      }

      .thumb-split-aside {
        width: 28px;
        flex-shrink: 0;
        border-radius: 6px;
        background: #eaf3de;
        border: 1px solid #c5d9a8;
      }

      .thumb-event-grid {
        display: flex;
        gap: 5px;
        margin-top: 4px;
      }

      .thumb-event-cell {
        flex: 1;
        height: 22px;
        border-radius: 5px;
        background: #e5e7eb;
      }

      .thumb-blank {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 100%;
        border: 1px dashed #d1d5db;
        border-radius: 8px;
        background: #ffffff;
      }

      .thumb-blank-inner {
        text-align: center;
        color: #6b7280;
      }

      .thumb-blank-inner .plus {
        font-size: 1.25rem;
        line-height: 1;
        margin-bottom: 4px;
      }

      .thumb-blank-inner .lbl {
        font-size: 0.6875rem;
      }

      .tpl-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 9px 10px;
        font-size: 0.75rem;
        color: #374151;
        min-height: 40px;
      }

      .tpl-name {
        font-weight: 600;
        color: #111827;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        min-width: 0;
      }

      .tpl-badge {
        flex-shrink: 0;
        padding: 3px 7px;
        font-size: 0.625rem;
        font-weight: 600;
        color: #185fa5;
        background: #e6f1fb;
        border: 1px solid #9ec5e8;
        border-radius: 5px;
      }

      .tpl-selected-pill {
        flex-shrink: 0;
        font-size: 0.625rem;
        font-weight: 600;
        color: #185fa5;
      }

      .selected-check {
        position: absolute;
        top: 8px;
        right: 8px;
        width: 20px;
        height: 20px;
        border-radius: 999px;
        background: #185fa5;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 0.75rem;
        line-height: 1;
        pointer-events: none;
      }

      @media (max-width: 900px) {
        .tpl-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 480px) {
        .tpl-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `,
  ],
})
export class EmailCampaignsTemplatesCardComponent implements OnInit {
  private readonly emailTemplateService = inject(EmailTemplateService);
  private readonly composerState = inject(CampaignComposerStateService);

  readonly templates$ = this.emailTemplateService.getTemplates();

  selectedTemplateId: string | null = null;

  ngOnInit(): void {
    const current = this.composerState.getSelectedTemplate();
    this.selectedTemplateId = current?.id ?? null;
  }

  selectTemplate(template: EmailTemplate): void {
    this.selectedTemplateId = template.id;
    this.composerState.setSelectedTemplate(template);
  }

  getAccent(category: EmailTemplate['category']): string {
    const map: Record<EmailTemplate['category'], string> = {
      welcome: '#185FA5',
      promotion: '#3B6D11',
      institutional: '#534AB7',
      'product-update': '#185FA5',
      event: '#EF9F27',
      reactivation: '#A32D2D',
      blank: '#E5E7EB',
    };
    return map[category];
  }

  isBlank(template: EmailTemplate): boolean {
    return template.category === 'blank';
  }

  onNewTemplate(): void {
    console.log('New template');
  }
}
