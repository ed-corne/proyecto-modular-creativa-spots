"use client";
import { createClient } from "@/utils/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

async function fetchPostByUser(userId) {
  const supabase = createClient();
  if (!userId) {
    throw new error();
  }
  const { data, error } = await supabase
    .from("posts")
    .select("*, photos(*)")
    .eq("user_id", userId);

  if (error) throw error;
  return data;
}

export function usePostByUser(userId) {
  const router = useRouter();
  return useQuery({
    queryKey: ["postByUser"],
    queryFn: () => fetchPostByUser(userId),
    retry: false,
    enabled: !!userId,
    onSuccess: (data) => {
      if (!data) {
        router.push("/login");
      }
    },
  });
}
