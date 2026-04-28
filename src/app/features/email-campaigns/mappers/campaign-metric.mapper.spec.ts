import { CampaignMetricDto } from '../dto/campaign-metric.dto';
import { mapCampaignMetricDtoToModel } from './campaign-metric.mapper';

describe('campaign metric mapper', () => {
  it('normalizes unknown trend to stable', () => {
    const dto: CampaignMetricDto = {
      id: 'metric-1',
      label: 'Metric',
      value: '10',
      delta: '+1',
      trend: 'invalid-trend',
    };

    const model = mapCampaignMetricDtoToModel(dto);
    expect(model.trend).toBe('stable');
  });
});
