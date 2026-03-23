
export interface ShortUrl {
  id: string;
  original_url: string;
  short_code: string;
  clicks: number;
  created_at: string;
}

export interface UrlServiceResponse {
  success: boolean;
  data?: ShortUrl;
  error?: string;
}

export interface GlobalStats {
  totalLinks: number;
  totalClicks: number;
}

// Added Domain interface to fix Error in DomainManager.tsx
export interface Domain {
  id: string;
  hostname: string;
  status: 'active' | 'pending' | 'error';
  created_at: string;
}
