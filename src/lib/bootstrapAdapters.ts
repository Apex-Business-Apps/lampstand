import { setAIAdapter } from '@/lib/adapters';
import { isSupabaseConfigured } from '@/integrations/supabase/config';

export function bootstrapAdapters(): void {
  if (isSupabaseConfigured()) {
    // Loaded with the companion (see App.tsx), so the public pages never download it
    import('@/lib/groq').then(({ GroqAIAdapter }) => {
      setAIAdapter(new GroqAIAdapter());
    }).catch(() => {
      // GroqAIAdapter unavailable: LocalAIAdapter remains active (already the default)
    });
  }
  // Otherwise LocalAIAdapter remains (already the default in adapters.ts)
}
