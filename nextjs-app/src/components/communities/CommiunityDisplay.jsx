/*"use client";
import { useQuery } from "@tanstack/react-query";
import PostItem from "../post/PostItem";
import { createClient } from "@/utils/supabase/client";
import PostCard from "../user/PostCard";

export const CommunityDisplay = ({ communityId }) => {
  const fetchCommunityPost = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*, communities(name), photos(*)")
      .eq("community_id", communityId)
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  };
  const { data, error, isLoading } = useQuery({
    queryKey: ["communityPost", communityId],
    queryFn: () => fetchCommunityPost(),
  });

  if (isLoading)
    return <div className="py-4 text-center">Loading communities...</div>;
  if (error)
    return (
      <div className="py-4 text-center text-red-500">
        Error: {error.message}
      </div>
    );
  return (
    <div>
      <h2 className="mb-6 bg-gradient-to-r from-xanthous to-xanthous-300 bg-clip-text text-center text-6xl font-bold text-transparent">
        {data && data[0]?.communities.name} Community Posts
      </h2>

      {data && data.length > 0 ? (
        <div className="flex flex-wrap justify-center gap-6">
          {data.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-400">
          No posts in this community yet.
        </p>
      )}
    </div>
  );
};*/
