"use client";
import { createClient } from "@/utils/supabase/client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { IoMdPersonAdd } from "react-icons/io";
import { RiUserFollowFill } from "react-icons/ri";

const FollowUserBtn = ({ followingId }) => {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const [currentUser, setCurrentUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // 🔹 Obtener usuario actual desde Supabase
  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setCurrentUser(user);
      setLoadingUser(false);
    };
    getUser();
  }, [supabase]);

  // 🔹 Verificar si el usuario actual sigue al perfil
  const checkIfFollowing = async () => {
    const { data, error } = await supabase
      .from("followers")
      .select("*")
      .eq("follower_id", currentUser.id)
      .eq("following_id", followingId)
      .maybeSingle();

    if (error) throw new Error(error.message);
    return !!data;
  };

  // 🔹 Obtener contadores de seguidores / seguidos
  const getFollowCounts = async () => {
    const { count: followers } = await supabase
      .from("followers")
      .select("*", { count: "exact", head: true })
      .eq("following_id", followingId);

    const { count: following } = await supabase
      .from("followers")
      .select("*", { count: "exact", head: true })
      .eq("follower_id", followingId);

    return { followers: followers || 0, following: following || 0 };
  };

  // 🔹 Query 1: saber si lo sigue
  const { data: isFollowing, isLoading: loadingFollowState } = useQuery({
    queryKey: ["isFollowing", currentUser?.id, followingId],
    queryFn: checkIfFollowing,
    enabled: !!currentUser && !!followingId,
  });

  // 🔹 Query 2: obtener conteos
  const {
    data: counts,
    isLoading: loadingCounts,
    error: countError,
  } = useQuery({
    queryKey: ["followsCount", followingId],
    queryFn: getFollowCounts,
    refetchInterval: 10000,
    enabled: !!followingId,
  });

  // 🔹 Mutación: seguir / dejar de seguir
  const { mutate, isPending } = useMutation({
    mutationFn: async () => {
      if (!currentUser?.id) throw new Error("Necesitas iniciar sesión");

      if (isFollowing) {
        const { error } = await supabase
          .from("followers")
          .delete()
          .eq("follower_id", currentUser.id)
          .eq("following_id", followingId);
        if (error) throw new Error(error.message);
      } else {
        const { error } = await supabase.from("followers").insert({
          follower_id: currentUser.id,
          following_id: followingId,
        });
        if (error) throw new Error(error.message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["isFollowing", currentUser?.id, followingId],
      });
      queryClient.invalidateQueries({
        queryKey: ["followsCount", followingId],
      });
    },
  });

  // 🔹 Manejo de estados de carga
  if (loadingUser || loadingFollowState || !currentUser) return null;
  //if (currentUser.id === followingId) return null; // No mostrar si es su propio perfil
  if (loadingCounts) return <div>Cargando seguidores...</div>;
  if (countError) return <div>Error al obtener datos</div>;

  return (
    <div className="flex items-center gap-4 text-sm text-platinum-500 md:text-base">
      <span>Seguidores: {counts?.followers ?? 0}</span>
      <span>Siguiendo: {counts?.following ?? 0}</span>
      {currentUser.id !== followingId && (
        <button
          onClick={() => mutate()}
          disabled={isPending}
          className={`rounded-full p-3 transition-colors duration-200 ${
            isFollowing
              ? "bg-cyan-500/25 text-white hover:bg-cyan-500/40"
              : "bg-white/5 text-white hover:bg-white/20"
          }`}
        >
          {isFollowing ? <RiUserFollowFill /> : <IoMdPersonAdd />}
        </button>
      )}
    </div>
  );
};

export default FollowUserBtn;
