"use client";
import { createClient } from "@/utils/supabase/client";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { BsBookmark, BsBookmarkFill } from "react-icons/bs";

const SavePostBtn = ({ postId }) => {
  const supabase = createClient();
  const [currentUserId, setCurrentUserId] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setCurrentUserId(user?.id);
    };
    getUser();
  }, []);

  const checkIfSaved = async () => {
    const { data, error } = await supabase
      .from("saved_post")
      .select("*")
      .eq("user_id", currentUserId)
      .eq("post_id", postId)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return !!data;
  };

  const {
    data: isSaved,
    refetch: refetchSaveState,
    isLoading,
  } = useQuery({
    queryKey: ["isSaved", currentUserId, postId],
    queryFn: checkIfSaved,
    enabled: !!currentUserId && !!postId,
  });

  const handleSave = async () => {
    await supabase.from("saved_post").insert({
      user_id: currentUserId,
      post_id: postId,
    });
    refetchSaveState();
  };

  const handleUnsave = async () => {
    await supabase
      .from("saved_post")
      .delete()
      .eq("user_id", currentUserId)
      .eq("post_id", postId);
    refetchSaveState();
  };

  if (isLoading || !currentUserId) return null;

  //if (currentUserId === followingId) return null; // No mostrar si es su propio perfil

  return (
    <div className="my-4 flex items-center">
      <button
        onClick={isSaved ? handleUnsave : handleSave}
        title={isSaved ? "Eliminar de guardados" : "Guardar esta publicación"}
        className={`flex items-center gap-2 rounded-2xl px-5 py-2 font-medium transition-colors duration-200
      ${
        isSaved
          ? "bg-cyan-500 text-white hover:bg-cyan-300"
          : "bg-platinum-800 text-platinum-100 hover:bg-platinum-400"
      }`}
      >
        {isSaved ? <BsBookmarkFill /> : <BsBookmark />}
        <span>{isSaved ? "Guardado" : "Guardar"}</span>
      </button>
    </div>
  );
};

export default SavePostBtn;
