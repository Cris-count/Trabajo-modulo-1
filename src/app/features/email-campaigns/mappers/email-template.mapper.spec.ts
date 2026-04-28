import { EmailTemplateDto } from '../dto/email-template.dto';
import { mapEmailTemplateDtoToModel } from './email-template.mapper';

describe('email template mapper', () => {
  it('normalizes unknown category to blank', () => {
    const dto: EmailTemplateDto = {
      id: 'tpl-1',
      name: 'Template',
      description: 'Desc',
      category: 'invalid-category',
    };

    const model = mapEmailTemplateDtoToModel(dto);
    expect(model.category).toBe('blank');
  });
});
