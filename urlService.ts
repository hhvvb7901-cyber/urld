
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://lyxjauumalfdimskqlkt.supabase.co';
const supabaseAnonKey = 'sb_publishable_Mc80hXdkQQJLxHjDuhhyFw_NDIBd-w8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
