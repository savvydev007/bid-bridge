
export interface SamGovOpportunity {
  noticeId: string;
  title: string;
  solicitationNumber?: string;
  fullParentPathName?: string;
  fullParentPathCode?: string;
  postedDate: string;
  responseDeadLine?: string;
  inactive?: string;
  archiveDate?: string;
  archiveType?: string;
  active?: string;
  naicsCode?: string;
  classificationCode?: string;
  setAside?: string;
  setAsideCode?: string;
  typeOfSetAside?: string;
  typeOfSetAsideDescription?: string;
  organizationType?: string;
  officeAddress?: {
    zipcode?: string;
    city?: string;
    state?: string;
    countryCode?: string;
  };
  placeOfPerformance?: {
    city?: string;
    state?: string;
    country?: string;
    zip?: string;
  };
  additionalInfoLink?: string;
  uiLink?: string;
  links?: Array<{
    rel: string;
    href: string;
  }>;
  descriptions?: Array<{
    body?: string;
  }>;
  pointOfContact?: Array<{
    type?: string;
    title?: string;
    fullName?: string;
    email?: string;
    phone?: string;
    fax?: string;
  }>;
  resourceLinks?: Array<{
    name?: string;
    url?: string;
    description?: string;
  }>;
}

export interface SamGovApiResponse {
  opportunitiesData: SamGovOpportunity[];
  totalRecords?: number;
  limit?: number;
  offset?: number;
}
