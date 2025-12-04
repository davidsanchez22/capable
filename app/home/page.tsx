"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState<any>(null);  // <-- fix typing

  useEffect(() => {
    async function load() {
      const { data } = await supabase.auth.getSession();

      // 🚨 IMPORTANT CHANGE: Do NOT redirect yet.
      setSession(data.session);
      setLoading(false);
    }

    load();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, s) => setSession(s)
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <p className="p-8">Loading...</p>;

  if (!session) {
    return <p className="p-8">No session yet…</p>;  // temporary
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Welcome!</h1>
      <p>You are logged in as: {session.user.email}</p>
    </div>
  );
}
