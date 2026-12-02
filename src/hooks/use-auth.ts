"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getCurrentProfile, type Profile } from "@/services/auth.service";

export function useAuth() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    async function load() {
      const current = await getCurrentProfile();
      if (!active) return;
      setProfile(current);
      setLoading(false);
    }

    load();

    // Mag-update kapag nag-login o nag-logout
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      // setTimeout para hindi mag-deadlock ang Supabase client
      setTimeout(load, 0);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return { profile, loading };
}