import { Component } from '@angular/core';
import { NgFor, NgIf, NgSwitch, NgSwitchCase } from '@angular/common';

export type SidebarIcon =
  | 'mail'
  | 'clock'
  | 'draft'
  | 'automated'
  | 'template'
  | 'image'
  | 'contacts'
  | 'segments'
  | 'performance'
  | 'ab';

export interface SidebarNavItem {
  label: string;
  icon: SidebarIcon;
  badge?: string;
}

export interface SidebarSection {
  label: string;
  items: SidebarNavItem[];
}

@Component({
  selector: 'app-superadmin-sidebar',
  imports: [NgFor, NgIf, NgSwitch, NgSwitchCase],
  templateUrl: './superadmin-sidebar.component.html',
  styles: [
    `
      .sidebar {
        width: 220px;
        flex-shrink: 0;
        background: #ffffff;
        border-right: 1px solid #e5e7eb;
        padding: 16px 0 24px;
        display: flex;
        flex-direction: column;
        gap: 4px;
      }

      .nav-section h3 {
        margin: 16px 0 8px;
        padding: 0 16px;
        font-size: 0.6875rem;
        font-weight: 600;
        letter-spacing: 0.06em;
        color: #6b7280;
        text-transform: uppercase;
      }

      .nav-section:first-child h3 {
        margin-top: 0;
      }

      .nav-item {
        display: flex;
        align-items: center;
        gap: 10px;
        width: 100%;
        padding: 9px 14px 9px 16px;
        margin: 0 8px;
        max-width: calc(100% - 16px);
        border: none;
        border-radius: 8px;
        background: transparent;
        cursor: pointer;
        text-align: left;
        font-size: 0.8125rem;
        font-weight: 500;
        color: #374151;
        transition: background 0.15s ease, color 0.15s ease;
      }

      .nav-item:hover {
        background: #f8fafc;
        color: #111827;
      }

      .nav-item.active {
        background: #e6f1fb;
        color: #185fa5;
        box-shadow: inset 3px 0 0 #185fa5;
      }

      .nav-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        flex-shrink: 0;
        color: #6b7280;
      }

      .nav-item.active .nav-icon {
        color: #185fa5;
      }

      .nav-icon svg {
        display: block;
        stroke: currentColor;
        fill: none;
      }

      .badge {
        margin-left: auto;
        padding: 2px 7px;
        font-size: 0.6875rem;
        font-weight: 600;
        color: #633806;
        background: #faeeda;
        border: 1px solid #ef9f27;
        border-radius: 6px;
        line-height: 1.2;
      }

      @media (max-width: 767px) {
        .sidebar {
          width: 100%;
          border-right: none;
          border-bottom: 1px solid #e5e7eb;
          padding-bottom: 12px;
        }

        .nav-item {
          max-width: 100%;
        }
      }
    `,
  ],
})
export class SuperadminSidebarComponent {
  readonly sections: SidebarSection[] = [
    {
      label: 'CAMPAIGNS',
      items: [
        { label: 'All campaigns', icon: 'mail' },
        { label: 'Scheduled', icon: 'clock', badge: '3' },
        { label: 'Drafts', icon: 'draft' },
        { label: 'Automated', icon: 'automated' },
      ],
    },
    {
      label: 'CONTENT',
      items: [
        { label: 'Templates', icon: 'template' },
        { label: 'Image library', icon: 'image' },
      ],
    },
    {
      label: 'AUDIENCE',
      items: [
        { label: 'Contacts', icon: 'contacts' },
        { label: 'Segments', icon: 'segments' },
      ],
    },
    {
      label: 'ANALYTICS',
      items: [
        { label: 'Performance', icon: 'performance' },
        { label: 'A/B tests', icon: 'ab' },
      ],
    },
  ];

  activeItem = 'All campaigns';

  setActiveItem(label: string): void {
    this.activeItem = label;
  }
}
