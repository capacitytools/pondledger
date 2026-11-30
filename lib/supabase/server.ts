import "server-only";

import { createServerClient } from "@supabase/ssr";

import { createClient } from "@supabase/supabase-js";

import { cookies } from "next/headers";

function requiredEnv(name: string): string {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(
      `Missing required environment variable: ${name}`
    );
  }

  return value;
}

/**
 * Cookie-aware, user-scoped client
 * for Server Components and server actions.
 */

export async function getPublicSupabase() {
  const cookieStore = await cookies();

  return createServerClient(
    requiredEnv("NEXT_PUBLIC_SUPABASE_URL"),

    requiredEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),

    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },

        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(
              ({ name, value, options }) => {
                cookieStore.set(
                  name,
                  value,
                  options
                );
              }
            );
          } catch {
            // Server Components cannot always write cookies.
            // Middleware refreshes sessions.
          }
        },
      },
    }
  );
}

/**
 * Elevated server-only client.
 *
 * Never import into a Client Component
 * or expose its key.
 */

export function getAdminSupabase() {
  return createClient(
    requiredEnv("NEXT_PUBLIC_SUPABASE_URL"),

    requiredEnv("SUPABASE_SERVICE_ROLE_KEY"),

    {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    }
  );
}