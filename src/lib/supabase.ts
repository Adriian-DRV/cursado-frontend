/**
 * supabase.ts
 * Cliente de Supabase para la conexión con la base de datos y autenticación.
 * Se importa desde cualquier parte del proyecto donde se necesite.
 */

import { createClient } from "@supabase/supabase-js";

// Acceso a las variables de entorno y guardar el valor en las constantes
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Creación de conexión con Supabase
export const supabase = createClient(supabaseUrl,supabaseAnonKey)

