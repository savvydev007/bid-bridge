export const routeToPermission: Record<string, string> = {
  '/dashboard': 'dashboard',
  '/account': 'company_profile',
  '/billing': 'billing',
  '/business': 'business_center',
  '/business-details': 'business_center',
  '/team-sync': 'team_sync',
  '/business-details/team-sync': 'team_sync',
  '/project-sync': 'project_sync',
  '/business-details/project-sync': 'project_sync',
  '/vendor-vault': 'vendor_vault',
  '/bid360-search': 'bid360',
  '/smart-source': 'smartsource',
  '/smart-source/match': 'smartsource',
  '/smart-match': 'smartsource',
  '/smart-start': 'smartsource',
  '/task-tracker': 'task_tracker',
  '/collab-hub': 'collab_hub',
  '/risk-shield': 'risk_shield',
  '/help-ticket': 'chatbot_support',
  '/document-emailing': 'document_emailing'
};

export const AVAILABLE_PERMISSIONS = [
  'dashboard',
  'company_profile',
  'billing',
  'chatbot_support',
  'business_center',
  'team_sync',
  'project_sync',
  'vendor_vault',
  'document_emailing',
  'bid360',
  'smartsource',
  'task_tracker',
  'collab_hub',
  'risk_shield'
] as const; 