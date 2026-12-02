import { createClient } from "@/lib/supabase/client";

export type UserRole = "resident" | "staff" | "admin";

export type Profile = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
};

// Isinasalin ang mga error ng Supabase sa wikang madaling intindihin
function translateAuthError(message: string) {
  if (message.includes("Invalid login credentials")) {
    return "Mali ang email o password.";
  }
  if (message.includes("already registered")) {
    return "May account na gamit ang email na ito. Subukang mag-login.";
  }
  if (message.includes("Email not confirmed")) {
    return "Hindi pa na-confirm ang email mo. Tingnan ang inbox mo.";
  }
  if (message.includes("Password should be")) {
    return "Masyadong mahina ang password. Gumamit ng hindi bababa sa 8 karakter.";
  }
  return "May nangyaring problema. Subukan ulit mamaya.";
}

export async function signUp(input: {
  email: string;
  password: string;
  fullName: string;
}) {
  const supabase = createClient();
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: { data: { full_name: input.fullName } },
  });

  if (error) throw new Error(translateAuthError(error.message));

  // Walang session kapag kailangan pang i-confirm ang email
  return { needsEmailConfirmation: !data.session };
}

export async function signIn(input: { email: string; password: string }) {
  const supabase = createClient();
  const { error } = await supabase.auth.signInWithPassword(input);

  if (error) throw new Error(translateAuthError(error.message));
}

export async function signOut() {
  const supabase = createClient();
  await supabase.auth.signOut();
}

export async function getCurrentProfile(): Promise<Profile | null> {
  const supabase = createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("full_name, role")
    .eq("id", user.id)
    .single();

  if (error || !data) return null;

  return {
    id: user.id,
    email: user.email ?? "",
    fullName: data.full_name,
    role: data.role as UserRole,
  };
}