const runtimeConfig = (globalThis as { __env?: { apiUrl?: string } }).__env;

export const EMAIL_CAMPAIGNS_API_CONFIG = {
  useMockData: true,
  basePath: '/api/v1/super-admin',
  endpoints: {
    campaigns: '/email-campaigns',
    templates: '/email-templates',
    audienceSegments: '/audience-segments',
    deliverability: '/email-deliverability',
    campaignById: (id: string) => `/email-campaigns/${id}`,
    campaignSchedule: (id: string) => `/email-campaigns/${id}/schedule`,
    campaignSendTest: (id: string) => `/email-campaigns/${id}/send-test`,
    campaignPause: (id: string) => `/email-campaigns/${id}/pause`,
    campaignResume: (id: string) => `/email-campaigns/${id}/resume`,
    campaignEvents: (campaignId: string) => `/email-campaigns/${campaignId}/events`,
  },
} as const;

export function buildEmailCampaignsApiUrl(endpoint: string): string {
  const configuredApiUrl = runtimeConfig?.apiUrl?.trim() ?? '';
  const normalizedApiUrl = configuredApiUrl.replace(/\/+$/, '');
  const normalizedBasePath = EMAIL_CAMPAIGNS_API_CONFIG.basePath.replace(/\/+$/, '');
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${normalizedApiUrl}${normalizedBasePath}${normalizedEndpoint}`;
}
