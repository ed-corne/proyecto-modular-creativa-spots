import { createClient } from "@/utils/supabase/client";

export const createNewPost = async ({ post, imageFile, userId }) => {
  const supabase = createClient();
  const filePath = `photograpy-${Date.now()}`;

  // Subir imagen
  const { error: uploadError } = await supabase.storage
    .from("post-images")
    .upload(filePath, imageFile);
  if (uploadError) throw new Error(uploadError.message);

  // Obtener URL pública
  const { data: publicURLData } = supabase.storage
    .from("post-images")
    .getPublicUrl(filePath);
  const publicUrl = publicURLData?.publicUrl;
  if (!publicUrl) throw new Error("No se pudo obtener la URL de la imagen");

  // Insertar en tabla photos
  const { data: photoData, error: photoError } = await supabase
    .from("photos")
    .insert({ url: publicUrl })
    .select()
    .single();
  if (photoError) throw new Error(photoError.message);

  // Insertar post
  const { data, error } = await supabase
    .from("posts")
    .insert({ ...post, user_id: userId, photo_id: photoData.id })
    .select("*")
    .single();
  if (error) throw new Error(error.message);

  return data;
};
