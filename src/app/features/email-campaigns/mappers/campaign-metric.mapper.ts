import { CampaignMetricDto } from '../dto/campaign-metric.dto';
import { CampaignMetric } from '../models/campaign-metric.model';

const allowedTrends: CampaignMetric['trend'][] = ['up', 'down', 'stable'];

function normalizeTrend(trend: string): CampaignMetric['trend'] {
  return allowedTrends.includes(trend as CampaignMetric['trend']) ? (trend as CampaignMetric['trend']) : 'stable';
}

export function mapCampaignMetricDtoToModel(dto: CampaignMetricDto): CampaignMetric {
  return {
    id: dto.id,
    label: dto.label,
    value: dto.value,
    delta: dto.delta,
    trend: normalizeTrend(dto.trend),
  };
}

export function mapCampaignMetricModelToDto(model: CampaignMetric): CampaignMetricDto {
  return {
    id: model.id,
    label: model.label,
    value: model.value,
    delta: model.delta,
    trend: model.trend,
  };
}
