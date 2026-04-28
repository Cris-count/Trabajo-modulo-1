export interface EmailTemplateDto {
  id: string;
  name: string;
  description: string;
  category: string;
  badge?: string;
  is_default?: boolean;
}
