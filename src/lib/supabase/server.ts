import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'

export async function createClient() {
  const cookieStore = await cookies()

  return createServerClient(
    "https://lfcoomseaqoaozbmsylq.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmY29vbXNlYXFvYW96Ym1zeWxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTkxMDYsImV4cCI6MjExMjE5NTEwNn0.xQ6rIg4ca4mGpj55HXjDY8-9_wTpoLuKo01ZAHbcIVs",
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            )
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing sessions.
          }
        },
      },
    }
  )
}
