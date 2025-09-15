
export interface WebsiteData {
  id: string;
  name: string;
  url: string;
  state: string;
  type: string;
  description: string;
  keywords: string[];
}

export interface StateOption {
  value: string;
  label: string;
}

export interface TypeOption {
  value: string;
  label: string;
}
