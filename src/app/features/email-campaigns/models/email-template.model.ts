export interface EmailTemplate {
  id: string;
  name: string;
  description: string;
  category:
    | 'welcome'
    | 'promotion'
    | 'institutional'
    | 'product-update'
    | 'event'
    | 'reactivation'
    | 'blank';
  badge?: string;
  isDefault?: boolean;
  selected?: boolean;
}
