import { createClient } from "@/utils/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

async function fetchSavedPosts(userId) {
  const supabase = createClient();
  if (!userId) {
    return null;
  }
  const { data, error } = await supabase
    .from("saved_post")
    .select("post:post_id(*, photos(*))") // join con tabla posts
    .eq("user_id", userId);

  if (error) throw error;
  return data.map((item) => item.post);
}

export function useSavedPosts(userId) {
  const router = useRouter();
  return useQuery({
    queryKey: ["savedPosts"],
    queryFn: () => fetchSavedPosts(userId),
    retry: false,
    enabled: !!userId,
    onSuccess: (data) => {
      if (!data) {
        router.push("/login");
      }
    },
  });
}
