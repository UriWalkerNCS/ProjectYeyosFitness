import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://TU_SUPABASE_URL.supabase.co'; // Reemplaza con tu URL de Supabase
const SUPABASE_ANON_KEY = 'TU_SUPABASE_ANON_KEY'; // Reemplaza con tu anon key

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);