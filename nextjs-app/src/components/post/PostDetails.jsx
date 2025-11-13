"use client";
import { createClient } from "@/utils/supabase/client";
import { useQuery } from "@tanstack/react-query";
import LikeButton from "./LikeButton";
import CommetSection from "./CommetSection";
import { MapView } from "../map";
import CustomTitle from "../ui/CustomTitle";
import ImgPreview from "../ui/ImgPreview";
import GoogleMapsLink from "../ui/GoogleMapsLink";
import SavePostBtn from "../search/SavePostBtn";

const PostDetails = ({ postId }) => {
  const fetchPostById = async (id) => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("posts")
      .select("*, photos(*)")
      .eq("id", id)
      .single();

    if (error) throw new Error(error.message);
    return data;
  };

  const { data, error, isLoading } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPostById(postId),
  });
  if (isLoading) {
    return <div> Loading posts...</div>;
  }
  if (error) {
    console.log(error);
    return <div>Error: {error.message}</div>;
  }

  return (
    <div className="mx-3 max-w-5xl lg:mx-auto">
      <CustomTitle>{data?.title}</CustomTitle>
      {data?.photos?.url && (
        <div className="flex w-full flex-col justify-center gap-4 md:flex-row">
          <ImgPreview preview={data?.photos?.url} justify="justify-center" />
          <div className="mb-4 flex h-auto w-full flex-col justify-between md:my-6">
            {/* Contenido arriba */}
            <div>
              <p className="text-gray-400 ">{data?.content}</p>
              <p className="text-sm text-gray-500">
                Publicado: {new Date(data.created_at).toLocaleDateString()}
              </p>
            </div>

            {/* Botones abajo */}
            <div className="mt-4 flex flex-wrap gap-2 ">
              <LikeButton postId={postId} />
              <SavePostBtn postId={postId} />
              <GoogleMapsLink lat={data.latitude} lng={data.length} />
            </div>
          </div>
        </div>
      )}

      <div className=" w-full overflow-hidden rounded-2xl shadow-xl">
        <MapView latitude={data.latitude} longitude={data.length} />
      </div>
      <CommetSection postId={postId} />
    </div>
  );
};

export default PostDetails;
