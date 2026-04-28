import { Component, inject } from '@angular/core';
import { AsyncPipe, NgClass, NgFor, NgIf } from '@angular/common';
import { CampaignMetricsService } from '../../services/campaign-metrics.service';

@Component({
  selector: 'app-email-campaigns-kpi-row',
  imports: [AsyncPipe, NgFor, NgIf, NgClass],
  templateUrl: './email-campaigns-kpi-row.component.html',
  styles: [
    `
      .kpi-row {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px;
      }

      .kpi-card {
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 10px;
        padding: 16px 18px;
        min-width: 0;
      }

      .kpi-label {
        margin: 0 0 8px;
        font-size: 0.75rem;
        font-weight: 500;
        color: #6b7280;
        line-height: 1.3;
      }

      .kpi-value {
        margin: 0;
        font-size: 1.625rem;
        font-weight: 600;
        letter-spacing: -0.03em;
        color: #111827;
        line-height: 1.15;
      }

      .kpi-delta {
        margin: 8px 0 0;
        font-size: 0.75rem;
        font-weight: 500;
        line-height: 1.3;
      }

      .kpi-delta.trend-up {
        color: #3b6d11;
      }

      .kpi-delta.trend-down {
        color: #a32d2d;
      }

      .kpi-delta.trend-stable {
        color: #6b7280;
      }

      @media (max-width: 1023px) {
        .kpi-row {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 599px) {
        .kpi-row {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `,
  ],
})
export class EmailCampaignsKpiRowComponent {
  private readonly campaignMetricsService = inject(CampaignMetricsService);

  readonly metrics$ = this.campaignMetricsService.getOverviewMetrics();
}
