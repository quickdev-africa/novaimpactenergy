import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables for admin client');
}

// Server-side only Supabase client with service role
export const supabaseAdmin = createClient<Database>(
  supabaseUrl,
  supabaseServiceKey,
  {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  }
);

// Admin database helpers
export const adminFetchConfigGroups = async () => {
  const { data, error } = await supabaseAdmin
    .from('config_groups')
    .select('*')
    .order('display_order');

  return { data, error };
};

export const adminUpdateConfigGroup = async (id: string, updates: { help_text?: string }) => {
  const { data, error } = await supabaseAdmin
    .from('config_groups')
    .update(updates as any)
    .eq('id', id)
    .select()
    .single();

  return { data, error };
};

export const adminFetchProducts = async () => {
  const { data, error } = await supabaseAdmin
    .from('products')
    .select(`
      *,
      config_groups (
        *,
        config_options (*)
      )
    `)
    .order('created_at', { ascending: false });

  return { data, error };
};

export default supabaseAdmin;