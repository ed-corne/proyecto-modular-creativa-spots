import { createClient } from "@/utils/supabase/server";

export const getServerUser = async () => {
  const supabase = createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data?.user) return null;
  return data.user;
};
