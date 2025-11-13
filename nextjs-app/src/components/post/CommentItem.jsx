"use client";
import { createClient } from "@/utils/supabase/client";
import { useState } from "react";
import useUser from "@/hooks/useUser";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

const CommentItem = ({ comment, postId }) => {
  const [showReply, setShowReply] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [replyText, setReplyText] = useState("");
  const { user, loading: userLoading } = useUser();
  const supabase = createClient();
  const queryClient = useQueryClient();

  const createReply = async (
    replyContent,
    postId,
    parentCommentId,
    userId,
    author,
  ) => {
    if (!userId || !author) {
      throw new Error("Es necesario iniciar sesion");
    }

    const { error } = await supabase.from("comments").insert({
      post_id: postId,
      content: replyContent,
      parent_comment_id: parentCommentId,
      user_id: userId,
      author: author,
    });
    if (error) throw new Error(error.message);
  };

  const { mutate, isPending, isError } = useMutation({
    mutationFn: (replyContent) => {
      createReply(
        replyContent,
        postId,
        comment.id,
        user?.id,
        user?.user_metadata.name,
      );
    },
    onMutate: () => {
      toast.loading("Enviando comentario...", { id: "replyToast" });
    },
    onSuccess: () => {
      toast.success("Comentario publicado", { id: "replyToast" });
      queryClient.invalidateQueries({ queryKey: ["comments", postId] });
      setReplyText("");
      setShowReply(false);
    },
    onError: (error) => {
      console.error(error);
      toast.error("Hubo un error al publicar", { id: "replyToast" });
    },
  });

  const handleReplySubmit = (e) => {
    e.preventDefault();
    if (!replyText) return;

    mutate(replyText);
  };

  return (
    <div className="border-l border-white/10 pl-4">
      <div className="mb-2">
        <div className="flex items-center space-x-2">
          {/* Display the commenter's username */}
          <span className="text-sm font-bold text-blue-400">
            {comment.author}
          </span>
          <span className="text-xs text-gray-500">
            {new Date(comment.created_at).toLocaleString()}
          </span>
        </div>
        <p className="text-gray-300">{comment.content}</p>
        <button onClick={() => setShowReply((prev) => !prev)} className="mt-1 ">
          {showReply ? (
            <span className="text-sm text-red-700">Cancelar</span>
          ) : (
            <span className="text-sm text-blue-500">Responder</span>
          )}
        </button>
      </div>
      {showReply && user && (
        <form onSubmit={handleReplySubmit} className="mb-2">
          <textarea
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            className="w-full rounded border border-white/10 bg-transparent p-2"
            placeholder="Escribe una respuesta..."
            rows={2}
          />
          <button
            type="submit"
            className=" my-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-emerald-500"
          >
            {isPending ? "Publicando..." : "publicar respuesta"}
          </button>
          {isError && <p className="text-red-500">Error al respoder.</p>}
        </form>
      )}
      {comment.children && comment.children.length > 0 && (
        <div>
          <button
            onClick={() => setIsCollapsed((prev) => !prev)}
            title={isCollapsed ? "Hide Replies" : "Show Replies"}
          >
            {isCollapsed ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-4 w-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 15l7-7 7 7"
                />
              </svg>
            )}
          </button>

          {isCollapsed && (
            <div className="space-y-2">
              {comment.children.map((child, key) => (
                <CommentItem key={key} comment={child} postId={postId} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CommentItem;
