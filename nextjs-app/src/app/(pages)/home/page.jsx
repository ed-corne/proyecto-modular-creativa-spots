"use client";
import { useEffect, useState } from "react";
import PostsGallery from "@/components/Gallery/PostsGallery";
import GlassAdCard from "@/components/spots/GlassAdCard";
import { createClient } from "@/utils/supabase/client";
import toast from "react-hot-toast";

export default function HomePage() {
  const supabase = createClient();

  const [AllPosts, setAllPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Función para obtener los posts
  const fetchAllPosts = async () => {
    const { data, error } = await supabase.from("posts").select("*, photos(*)");
    if (error) throw new Error(error.message);
    return data;
  };

  // Carga los posts con toast.promise
  const loadPosts = async () => {
    setIsLoading(true);
    setError(null);

    await toast
      .promise(fetchAllPosts(), {
        loading: "Cargando spots...",
        success: (data) =>
          !data?.length ? "No hay spots disponibles" : `Spots cargados`,
        error: "Error al cargar spots",
      })
      .then((data) => setAllPosts(data))
      .catch((err) => setError(err))
      .finally(() => setIsLoading(false));
  };

  useEffect(() => {
    loadPosts();
  }, []);

  return (
    <div className="relative px-3 pb-3">
      {error && (
        <p className="mt-4 text-red-500">
          Error al cargar publicaciones: {error.message}
        </p>
      )}

      {!isLoading && !error && AllPosts?.length > 0 && (
        <>
          <GlassAdCard />
          <hr className="border-gray-600" />
          <p className="mb-3 mt-8 text-start text-platinum">
            Recomendaciones de la comunidad
          </p>
          <PostsGallery posts={AllPosts} />
        </>
      )}
    </div>
  );
}
