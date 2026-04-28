import { EmailTemplateDto } from '../dto/email-template.dto';
import { EmailTemplate } from '../models/email-template.model';

const allowedTemplateCategories: EmailTemplate['category'][] = [
  'welcome',
  'promotion',
  'institutional',
  'product-update',
  'event',
  'reactivation',
  'blank',
];

function normalizeTemplateCategory(category: string): EmailTemplate['category'] {
  return allowedTemplateCategories.includes(category as EmailTemplate['category'])
    ? (category as EmailTemplate['category'])
    : 'blank';
}

export function mapEmailTemplateDtoToModel(dto: EmailTemplateDto): EmailTemplate {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    category: normalizeTemplateCategory(dto.category),
    badge: dto.badge,
    isDefault: dto.is_default,
  };
}

export function mapEmailTemplateModelToDto(model: EmailTemplate): EmailTemplateDto {
  return {
    id: model.id,
    name: model.name,
    description: model.description,
    category: model.category,
    badge: model.badge,
    is_default: model.isDefault,
  };
}
