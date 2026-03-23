
import { supabase } from '../lib/supabase';
import { ShortUrl, UrlServiceResponse, GlobalStats, Domain } from '../types';

const generateShortCode = (length: number = 6): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export const urlService = {
  shorten: async (originalUrl: string, customAlias?: string): Promise<UrlServiceResponse> => {
    try {
      new URL(originalUrl);
    } catch (e) {
      return { success: false, error: 'Invalid URL format. Please include http:// or https://' };
    }

    let shortCode = customAlias?.trim();
    
    if (shortCode) {
      const aliasRegex = /^[a-zA-Z0-9-_]+$/;
      if (!aliasRegex.test(shortCode)) {
        return { success: false, error: 'Alias can only contain letters, numbers, dashes, and underscores.' };
      }
      
      const { data: existing } = await supabase
        .from('short_urls')
        .select('short_code')
        .eq('short_code', shortCode)
        .maybeSingle();

      if (existing) {
        return { success: false, error: 'This custom alias is already taken. Try another one!' };
      }
    } else {
      shortCode = generateShortCode();
    }

    const { data, error } = await supabase
      .from('short_urls')
      .insert([
        { 
          original_url: originalUrl, 
          short_code: shortCode,
          clicks: 0
        }
      ])
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true, data: data as ShortUrl };
  },

  getByCode: async (code: string): Promise<ShortUrl | null> => {
    const { data, error } = await supabase
      .from('short_urls')
      .select('*')
      .eq('short_code', code)
      .maybeSingle();

    if (error || !data) return null;

    // Increment clicks
    await supabase
      .from('short_urls')
      .update({ clicks: (data.clicks || 0) + 1 })
      .eq('id', data.id);

    return data as ShortUrl;
  },

  getStats: async (): Promise<GlobalStats> => {
    try {
      const { data, count, error } = await supabase
        .from('short_urls')
        .select('clicks', { count: 'exact' });
      
      if (error) throw error;

      const totalLinks = count || 0;
      const totalClicks = data?.reduce((acc, curr) => acc + (curr.clicks || 0), 0) || 0;

      return {
        totalLinks,
        totalClicks
      };
    } catch (err) {
      console.error('Stats fetch error:', err);
      return { totalLinks: 0, totalClicks: 0 };
    }
  },

  // Added missing methods for DomainManager.tsx to fix Property 'getDomains'/'addDomain'/'deleteDomain' does not exist errors
  getDomains: (): Domain[] => {
    const saved = localStorage.getItem('urlde_domains');
    return saved ? JSON.parse(saved) : [];
  },

  addDomain: (hostname: string): void => {
    const domains = urlService.getDomains();
    const newDomain: Domain = {
      id: Math.random().toString(36).substring(2, 9),
      hostname,
      status: 'pending',
      created_at: new Date().toISOString()
    };
    const updated = [...domains, newDomain];
    localStorage.setItem('urlde_domains', JSON.stringify(updated));
    window.dispatchEvent(new Event('domains-updated'));
  },

  deleteDomain: (id: string): void => {
    const domains = urlService.getDomains();
    const updated = domains.filter(d => d.id !== id);
    localStorage.setItem('urlde_domains', JSON.stringify(updated));
    window.dispatchEvent(new Event('domains-updated'));
  }
};
