"use client";
import { createClient } from "@/utils/supabase/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import useUser from "@/hooks/useUser";
import { RiHeartLine, RiHeartFill } from "react-icons/ri";

const LikeButton = ({ postId }) => {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const { user, loading: userLoading } = useUser();

  // Función para manejar votos
  const handleLikes = async (postId, userId) => {
    const { data: existingVote } = await supabase
      .from("likes")
      .select("*")
      .eq("post_id", postId)
      .eq("user_id", userId)
      .maybeSingle();

    if (existingVote) {
      const { error } = await supabase
        .from("likes")
        .delete()
        .eq("id", existingVote.id);

      if (error) throw new Error(error.message);
    } else {
      const { data, error } = await supabase
        .from("likes")
        .insert({ post_id: postId, user_id: userId, vote: 1 });

      if (error) throw new Error(error.message);
    }
  };

  // obtener likes del post
  const getLikes = async (postId) => {
    const { data, error } = await supabase
      .from("likes")
      .select("*")
      .eq("post_id", postId);

    if (error) throw new Error(error.message);

    return data;
  };

  const {
    data: likes,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["likes", postId],
    queryFn: () => getLikes(postId),
    refetchInterval: 10000,
  });

  const { mutate } = useMutation({
    mutationFn: () => {
      if (!user.id) throw new Error("Necesitas iniciar sesion");
      return handleLikes(postId, user?.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["likes", postId] });
    },
  });

  // UI information
  if (isLoading) {
    return <div> Loading likes...</div>;
  }
  if (error) {
    console.log(error);
    return <div>Error: {error.message}</div>;
  }
  const likesCount = likes.length;
  const hasUserLiked = likes?.some((v) => v.user_id === user?.id);
  return (
    <div className="my-4 flex items-center">
      <button
        onClick={() => mutate()}
        className={`flex items-center gap-2 rounded-2xl px-5 py-2 font-medium transition-colors duration-200
          ${
            hasUserLiked
              ? "bg-pink-500 text-white hover:bg-pink-400"
              : "bg-platinum-800 text-platinum-100 hover:bg-platinum-400"
          }`}
      >
        {hasUserLiked ? <RiHeartFill /> : <RiHeartLine />}
        <span>Me encanta</span>
        <span className="ml-1 text-sm opacity-80">{likesCount}</span>
      </button>
    </div>
  );
};

export default LikeButton;
