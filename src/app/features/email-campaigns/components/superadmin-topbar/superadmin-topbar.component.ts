import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-superadmin-topbar',
  imports: [NgFor],
  templateUrl: './superadmin-topbar.component.html',
  styles: [
    `
      .topbar {
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;
        min-height: 52px;
        padding: 10px 20px;
        background: #ffffff;
        border-bottom: 1px solid #e5e7eb;
        position: sticky;
        top: 0;
        z-index: 20;
      }

      .brand {
        display: flex;
        align-items: center;
        gap: 10px;
        flex-shrink: 0;
      }

      .brand-mark {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 6px;
        background: #185fa5;
        flex-shrink: 0;
      }

      .brand-name {
        font-size: 0.9375rem;
        font-weight: 600;
        color: #111827;
        letter-spacing: -0.02em;
      }

      .superadmin-badge {
        margin-left: 2px;
        padding: 3px 9px;
        font-size: 0.6875rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: #633806;
        background: #faeeda;
        border: 1px solid #ef9f27;
        border-radius: 6px;
        text-transform: uppercase;
      }

      .topbar-tabs {
        display: flex;
        align-items: center;
        gap: 4px;
        flex: 1;
        justify-content: center;
        min-width: 0;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: thin;
        padding: 2px 0;
      }

      .topbar-tabs button {
        flex-shrink: 0;
        padding: 8px 12px;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #6b7280;
        background: transparent;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        white-space: nowrap;
        transition: color 0.15s ease, background 0.15s ease;
      }

      .topbar-tabs button:hover {
        color: #111827;
        background: #f8fafc;
      }

      .topbar-tabs button.active {
        color: #185fa5;
        background: #e6f1fb;
      }

      .topbar-actions {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-left: auto;
        flex-shrink: 0;
      }

      .avatar {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 34px;
        height: 34px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
        color: #185fa5;
        background: #e6f1fb;
        border: 1px solid #e5e7eb;
      }

      @media (max-width: 767px) {
        .topbar {
          align-items: flex-start;
        }

        .topbar-tabs {
          order: 3;
          flex-basis: 100%;
          justify-content: flex-start;
        }

        .topbar-actions {
          margin-left: 0;
        }
      }
    `,
  ],
})
export class SuperadminTopbarComponent {
  readonly tabs = ['Dashboard', 'Clients', 'Billing', 'Marketing', 'System'] as const;

  activeTab = 'Marketing';

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }
}
