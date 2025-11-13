"use client";
import { createClient } from "@/utils/supabase/client";
import useUser from "@/hooks/useUser";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import CommentItem from "./CommentItem";
import toast from "react-hot-toast";

const CommetSection = ({ postId }) => {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const [newCommentText, setNewCommentText] = useState("");
  const { user, loading: userLoading } = useUser();

  const createComment = async (newComment, postId, userId, author) => {
    if (!userId || !author) {
      throw new Error("Es necesario iniciar sesion");
    }

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      content: newComment.content,
      parent_comment_id: newComment.parent_comment_id || null,
      user_id: userId,
      author: author,
    });
    if (error) throw new Error(error.message);
  };

  // obtener likes del post
  const getComments = async (postId) => {
    const { data, error } = await supabase
      .from("comments")
      .select("*")
      .eq("post_id", postId)
      .order("created_at", { ascending: true });

    if (error) throw new Error(error.message);

    return data;
  };

  const {
    data: comments,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["comments", postId],
    queryFn: () => getComments(postId),
    refetchInterval: 10000,
  });

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (newComment) => {
      createComment(newComment, postId, user?.id, user?.user_metadata.name);
    },
    onMutate: () => {
      toast.loading("Publicando comentario...", { id: "commentToast" });
    },
    onSuccess: () => {
      toast.success("Comentario publicado", { id: "commentToast" });
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
    },
    onError: (error) => {
      console.error(error);
      toast.error("Hubo un error al publicar", { id: "commentToast" });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newCommentText) return;

    mutate({ content: newCommentText, parent_comment_id: null });
    setNewCommentText("");
  };

  /* Map of Comments - Organize Replies - Return Tree  */
  const buildCommentTree = (flatComments) => {
    const map = new Map();
    const roots = [];

    // Inicializa todos los comentarios con un array vacío de children
    flatComments.forEach((comment) => {
      map.set(comment.id, { ...comment, children: [] });
    });

    // Construye la jerarquía
    flatComments.forEach((comment) => {
      if (comment.parent_comment_id) {
        const parent = map.get(comment.parent_comment_id);
        if (parent) {
          parent.children.push(map.get(comment.id));
        }
      } else {
        roots.push(map.get(comment.id));
      }
    });

    return roots;
  };

  // UI information
  if (isLoading) {
    return <div> Loading comments...</div>;
  }
  if (error) {
    console.log(error);
    return <div>Error: {error.message}</div>;
  }

  const commentTree = comments ? buildCommentTree(comments) : [];

  return (
    <div className="mt-6">
      <h3 className="mb-4 text-2xl font-semibold">Comentarios</h3>
      {/* Create Comment Section */}
      {user ? (
        <form onSubmit={handleSubmit} className="mb-4 flex flex-col gap-2">
          <textarea
            value={newCommentText}
            onChange={(e) => setNewCommentText(e.target.value)}
            className="w-full resize-none rounded-xl border border-white/20 bg-transparent p-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            placeholder="Escribe un comentario..."
            rows={3}
          />

          <div className="flex justify-end">
            <button
              type="submit"
              className="my-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-emerald-500"
            >
              {isPending ? "Comentando..." : "Comentar"}
            </button>
          </div>

          {isError && <p className="text-sm text-red-500">{isError}</p>}
        </form>
      ) : (
        <p className="mb-4 text-gray-600">Inicia sesion para comentar.</p>
      )}

      {/* Comments Display Section */}
      <div className="space-y-4">
        {commentTree.map((comment, key) => (
          <CommentItem key={key} comment={comment} postId={postId} />
        ))}
      </div>
    </div>
  );
};

export default CommetSection;
