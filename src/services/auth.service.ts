import { createClient } from "@/lib/supabase/client";

export type UserRole = "resident" | "staff" | "admin";

export type Profile = {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
};

// Isinasalin ang mga error ng Supabase sa susi ng salin ("auth.error.*")
function translateAuthError(message: string) {
  if (message.includes("Invalid login credentials")) {
    return "auth.error.invalid";
  }
  if (message.includes("already registered")) {
    return "auth.error.exists";
  }
  if (message.includes("Email not confirmed")) {
    return "auth.error.unconfirmed";
  }
  if (message.includes("Password should be")) {
    return "auth.error.weak";
  }
  return "error.generic";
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
