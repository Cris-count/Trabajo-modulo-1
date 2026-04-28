import { AudienceSegmentDto } from '../dto/audience-segment.dto';
import { AudienceSegment } from '../models/audience-segment.model';

const allowedSegmentTypes: AudienceSegment['type'][] = [
  'prospects',
  'clients',
  'inactive',
  'plan',
  'trial',
  'custom',
];

function normalizeSegmentType(type: string): AudienceSegment['type'] {
  return allowedSegmentTypes.includes(type as AudienceSegment['type'])
    ? (type as AudienceSegment['type'])
    : 'custom';
}

export function mapAudienceSegmentDtoToModel(dto: AudienceSegmentDto): AudienceSegment {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    contactsCount: dto.contacts_count,
    type: normalizeSegmentType(dto.type),
  };
}

export function mapAudienceSegmentModelToDto(model: AudienceSegment): AudienceSegmentDto {
  return {
    id: model.id,
    name: model.name,
    description: model.description,
    contacts_count: model.contactsCount,
    type: model.type,
  };
}
