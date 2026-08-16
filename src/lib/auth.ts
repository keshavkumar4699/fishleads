import { getSupabaseClient } from "@/lib/supabase";

export async function signInWithEmail(email: string, password: string) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { ok: false, message: "Supabase is not configured." };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  return {
    ok: true,
    user: data.user,
    session: data.session,
  };
}

export async function signUpWithEmail(
  email: string,
  password: string,
  fullName: string,
  businessName: string,
) {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { ok: false, message: "Supabase is not configured." };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        business_name: businessName,
      },
    },
  });

  if (error) {
    return { ok: false, message: error.message };
  }

  return {
    ok: true,
    user: data.user,
    session: data.session,
  };
}

export async function signOut() {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return { ok: false, message: "Supabase is not configured." };
  }

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { ok: false, message: error.message };
  }

  return { ok: true };
}
