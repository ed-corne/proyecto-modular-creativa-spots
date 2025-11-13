"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

// login with magic link
export async function signInWithEmail(email) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithOtp({
    email: email,
    options: {
      // set this to false if you do not want the user to be automatically signed up
      shouldCreateUser: true,
      emailRedirectTo: "http://localhost:3000/home",
    },
  });
  if (error) {
    //redirect("/auth/error");
    console.log(error);
    return {
      success: false,
      message: "Hubo un error al enviar el correo.",
      error: error.message,
    };
  }

  return { success: true, message: "Revisa tu correo para continuar" };
}

// manage all providers
const signInWith = (provider) => async () => {
  const supabase = await createClient();

  const auth_callback_url = `${process.env.SITE_URL}/auth/callback`;

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: auth_callback_url,
    },
  });

  console.log(data);

  if (error) {
    console.log(error);
  }
  console.log(data.url);
  redirect(data.url);
};

export const signinWithGoogle = signInWith("google");
