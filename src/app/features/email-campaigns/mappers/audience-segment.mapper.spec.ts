import { AudienceSegmentDto } from '../dto/audience-segment.dto';
import { mapAudienceSegmentDtoToModel } from './audience-segment.mapper';

describe('audience segment mapper', () => {
  it('normalizes unknown type to custom', () => {
    const dto: AudienceSegmentDto = {
      id: 'seg-1',
      name: 'Segment',
      contacts_count: 12,
      type: 'not-supported',
    };

    const model = mapAudienceSegmentDtoToModel(dto);
    expect(model.type).toBe('custom');
  });
});
