// Configuración de Supabase para la aplicación del gimnasio
import { createClient } from '@supabase/supabase-js';

// Configuración de Supabase
const supabaseUrl = 'https://tzyyrkicekkxqyvtpocb.supabase.co'; // Reemplaza con tu URL de Supabase
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR6eXlya2ljZWtreHF5dnRwb2NiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc4MTUzOTYsImV4cCI6MjA3MzM5MTM5Nn0.MNhr5S8Mzw250DWdGma4Xsiym-yez1vjioZmlNPRJEw'; // Reemplaza con tu clave anónima de Supabase

// Crear cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
