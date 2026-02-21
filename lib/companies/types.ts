export interface CompanyEvent {
  audioUrl?: string | null;
  reportUrl: string | null;
  pdfUrl: string | null;
  eventId: number;
  eventTitle: string;
  eventDate: string;
  qnaTimestamp: number | null;
  fiscalPeriod: string;
  fiscalYear: string;
}

export interface CompanyColorSettings {
  brandColor: string;
}

export interface Company {
  companyId: number;
  companyName: string;
  companyCountry: string;
  companyTicker: string;
  displayName: string;
  infoUrl: string;
  liveUrl: string;
  logoLightUrl: string;
  logoDarkUrl: string;
  iconUrl: string | null;
  description: string;
  reportingCurrency: string;
  colorSettings: CompanyColorSettings;
  events: CompanyEvent[];
  isins: string[];
}

export interface CompaniesResponse {
  data: Company[];
}
