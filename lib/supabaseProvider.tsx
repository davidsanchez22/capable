"use client";

import { createContext, useContext, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const SupabaseContext = createContext<any>(null);

export function SupabaseProvider({ children, session }: any) {
  const [supabaseClient] = useState(() => supabase);

  return (
    <SupabaseContext.Provider value={{ supabaseClient, session }}>
      {children}
    </SupabaseContext.Provider>
  );
}

export function useSupabase() {
  const context = useContext(SupabaseContext);
  if (!context) throw new Error("useSupabase must be used inside SupabaseProvider");
  return context;
}
