import { createBrowserClient } from '@supabase/ssr'
import type { SupabaseClient } from '@supabase/supabase-js'

// Singleton instance — one client shared across the whole browser session.
// Creating multiple clients causes auth-lock contention ("Lock was released
// because another request stole it") and intermittent fetch failures.
let browserClient: SupabaseClient | undefined

export function createClient() {
  if (browserClient) return browserClient

  browserClient = createBrowserClient(
    "https://lfcoomseaqoaozbmsylq.supabase.co",
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxmY29vbXNlYXFvYW96Ym1zeWxxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2MTkxMDYsImV4cCI6MjExMjE5NTEwNn0.xQ6rIg4ca4mGpj55HXjDY8-9_wTpoLuKo01ZAHbcIVs"
  )

  return browserClient
}
