
import { WebsiteData } from './types';

export const mockWebsiteData: WebsiteData[] = [
  {
    id: '1',
    name: 'State of California Department of Education',
    url: 'https://www.cde.ca.gov/fg/fo/af/',
    state: 'California',
    type: 'Education',
    description: 'Funding opportunities for California schools and educational programs.',
    keywords: ['education', 'school', 'funding', 'grants']
  },
  {
    id: '2',
    name: 'Texas Health and Human Services',
    url: 'https://www.hhs.texas.gov/doing-business-hhs/grants',
    state: 'Texas',
    type: 'Healthcare',
    description: 'Grant opportunities for healthcare initiatives in Texas.',
    keywords: ['healthcare', 'medical', 'grants', 'texas']
  },
  {
    id: '3',
    name: 'New York State Contract Reporter',
    url: 'https://www.nyscr.ny.gov/',
    state: 'New York',
    type: 'Government',
    description: 'Official resource for New York State procurement opportunities.',
    keywords: ['government', 'procurement', 'contracts', 'new york']
  },
  {
    id: '4',
    name: 'Florida Department of Education',
    url: 'http://www.fldoe.org/schools/grants-for-k-12/',
    state: 'Florida',
    type: 'Education',
    description: 'K-12 Education grants for Florida schools.',
    keywords: ['education', 'school', 'k-12', 'florida']
  },
  {
    id: '5',
    name: 'Federal Grants Portal',
    url: 'https://www.grants.gov/',
    state: 'National',
    type: 'Government',
    description: 'Find and apply for federal grants across all agencies.',
    keywords: ['federal', 'government', 'grants', 'national']
  }
];

export const stateOptions = [
  { value: 'all', label: 'All States' },
  { value: 'Alabama', label: 'Alabama' },
  { value: 'Alaska', label: 'Alaska' },
  { value: 'Arizona', label: 'Arizona' },
  { value: 'Arkansas', label: 'Arkansas' },
  { value: 'California', label: 'California' },
  { value: 'Colorado', label: 'Colorado' },
  { value: 'Connecticut', label: 'Connecticut' },
  { value: 'Delaware', label: 'Delaware' },
  { value: 'Florida', label: 'Florida' },
  { value: 'Georgia', label: 'Georgia' },
  { value: 'Hawaii', label: 'Hawaii' },
  { value: 'Idaho', label: 'Idaho' },
  { value: 'Illinois', label: 'Illinois' },
  { value: 'Indiana', label: 'Indiana' },
  { value: 'Iowa', label: 'Iowa' },
  { value: 'Kansas', label: 'Kansas' },
  { value: 'Kentucky', label: 'Kentucky' },
  { value: 'Louisiana', label: 'Louisiana' },
  { value: 'Maine', label: 'Maine' },
  { value: 'Maryland', label: 'Maryland' },
  { value: 'Massachusetts', label: 'Massachusetts' },
  { value: 'Michigan', label: 'Michigan' },
  { value: 'Minnesota', label: 'Minnesota' },
  { value: 'Mississippi', label: 'Mississippi' },
  { value: 'Missouri', label: 'Missouri' },
  { value: 'Montana', label: 'Montana' },
  { value: 'Nebraska', label: 'Nebraska' },
  { value: 'Nevada', label: 'Nevada' },
  { value: 'New Hampshire', label: 'New Hampshire' },
  { value: 'New Jersey', label: 'New Jersey' },
  { value: 'New Mexico', label: 'New Mexico' },
  { value: 'New York', label: 'New York' },
  { value: 'North Carolina', label: 'North Carolina' },
  { value: 'North Dakota', label: 'North Dakota' },
  { value: 'Ohio', label: 'Ohio' },
  { value: 'Oklahoma', label: 'Oklahoma' },
  { value: 'Oregon', label: 'Oregon' },
  { value: 'Pennsylvania', label: 'Pennsylvania' },
  { value: 'Rhode Island', label: 'Rhode Island' },
  { value: 'South Carolina', label: 'South Carolina' },
  { value: 'South Dakota', label: 'South Dakota' },
  { value: 'Tennessee', label: 'Tennessee' },
  { value: 'Texas', label: 'Texas' },
  { value: 'Utah', label: 'Utah' },
  { value: 'Vermont', label: 'Vermont' },
  { value: 'Virginia', label: 'Virginia' },
  { value: 'Washington', label: 'Washington' },
  { value: 'West Virginia', label: 'West Virginia' },
  { value: 'Wisconsin', label: 'Wisconsin' },
  { value: 'Wyoming', label: 'Wyoming' },
  { value: 'National', label: 'National' }
];

export const typeOptions = [
  { value: 'all', label: 'All Types' },
  { value: 'Education', label: 'Education' },
  { value: 'Healthcare', label: 'Healthcare' },
  { value: 'Government', label: 'Government' },
  { value: 'Technology', label: 'Technology' },
  { value: 'Construction', label: 'Construction' },
  { value: 'Transportation', label: 'Transportation' },
  { value: 'Social Services', label: 'Social Services' }
];
