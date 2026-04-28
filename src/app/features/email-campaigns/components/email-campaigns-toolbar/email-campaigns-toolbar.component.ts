import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor } from '@angular/common';
import { EmailCampaignsTab } from '../../models/email-campaigns-tab.type';

@Component({
  selector: 'app-email-campaigns-toolbar',
  imports: [NgFor],
  templateUrl: './email-campaigns-toolbar.component.html',
  styles: [
    `
      .campaign-toolbar {
        background: #ffffff;
        border-bottom: 1px solid #e5e7eb;
        flex-shrink: 0;
      }

      .toolbar-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding: 18px 20px 14px;
        flex-wrap: wrap;
      }

      .toolbar-header h1 {
        margin: 0 0 6px;
        font-size: 1.25rem;
        font-weight: 600;
        color: #111827;
        letter-spacing: -0.02em;
      }

      .toolbar-header p {
        margin: 0;
        max-width: 520px;
        font-size: 0.8125rem;
        line-height: 1.5;
        color: #6b7280;
      }

      .toolbar-actions {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
        flex-wrap: wrap;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 9px 16px;
        font-size: 0.8125rem;
        font-weight: 500;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.15s ease, border-color 0.15s ease, opacity 0.15s ease;
        white-space: nowrap;
      }

      .btn.secondary {
        color: #374151;
        background: #ffffff;
        border: 1px solid #e5e7eb;
      }

      .btn.secondary:hover {
        background: #f8fafc;
        border-color: #d1d5db;
      }

      .btn.primary {
        color: #ffffff;
        background: #185fa5;
        border: 1px solid #185fa5;
      }

      .btn.primary:hover {
        opacity: 0.94;
      }

      .btn svg {
        flex-shrink: 0;
      }

      .campaign-tabs {
        display: flex;
        align-items: stretch;
        gap: 0;
        padding: 0 12px;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: thin;
      }

      .campaign-tabs button {
        flex-shrink: 0;
        padding: 12px 14px;
        margin-bottom: -1px;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #6b7280;
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        border-radius: 0;
        cursor: pointer;
        transition: color 0.15s ease, border-color 0.15s ease;
      }

      .campaign-tabs button:hover {
        color: #111827;
      }

      .campaign-tabs button.active {
        color: #185fa5;
        border-bottom-color: #185fa5;
      }

      @media (max-width: 767px) {
        .toolbar-header {
          flex-direction: column;
          align-items: stretch;
        }

        .toolbar-actions {
          width: 100%;
        }

        .toolbar-actions .btn {
          flex: 1;
          min-width: 0;
        }
      }
    `,
  ],
})
export class EmailCampaignsToolbarComponent {
  @Input() activeTab: EmailCampaignsTab = 'Overview';

  @Output() readonly tabChange = new EventEmitter<EmailCampaignsTab>();

  readonly tabs: readonly EmailCampaignsTab[] = [
    'Overview',
    'Campaigns',
    'Templates',
    'Audience',
    'Analytics',
    'Settings',
  ];

  setActiveTab(tab: EmailCampaignsTab): void {
    this.tabChange.emit(tab);
  }

  onImportContacts(): void {
    console.log('Import contacts');
  }

  onNewCampaign(): void {
    console.log('New campaign');
  }
}
