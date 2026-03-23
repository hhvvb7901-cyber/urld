
-- Supabase SQL Setup for urlde.com

-- Create the short_urls table
CREATE TABLE IF NOT EXISTS public.short_urls (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    original_url TEXT NOT NULL,
    short_code TEXT UNIQUE NOT NULL,
    clicks INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable Row Level Security
ALTER TABLE public.short_urls ENABLE ROW LEVEL SECURITY;

-- Create policies (Public can read and create)
CREATE POLICY "Public read access" ON public.short_urls FOR SELECT USING (true);
CREATE POLICY "Public insert access" ON public.short_urls FOR INSERT WITH CHECK (true);
CREATE POLICY "Public update access for clicks" ON public.short_urls FOR UPDATE USING (true);

-- Index for fast lookup
CREATE INDEX idx_short_code ON public.short_urls(short_code);
