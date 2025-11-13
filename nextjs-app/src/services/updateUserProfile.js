import { createClient } from "@/utils/supabase/client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const updateUserProfile = async ({ dataProfile, imageProfile }) => {
  const supabase = createClient();
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  let publicUrl = dataProfile.profile_photo;
  const filePath = `photo-profile-${Date.now()}`;
  // Subir imagen
  if (imageProfile) {
    const { error: uploadError } = await supabase.storage
      .from("profile-photos")
      .upload(filePath, imageProfile);
    if (uploadError) throw new Error(uploadError.message);

    // Obtener URL pública
    const { data: publicURLData } = supabase.storage
      .from("profile-photos")
      .getPublicUrl(filePath);
    publicUrl = publicURLData?.publicUrl;
    if (!publicUrl) throw new Error("No se pudo obtener la URL de la imagen");
  }
  // Actualizar en tabla de perfiles de usuario
  const { data, error } = await supabase
    .from("profiles")
    .update({
      name: dataProfile.name,
      username: dataProfile.username,
      instagram_user: dataProfile.instagram_user,
      web_site_url: dataProfile.web_site_url,
      bio: dataProfile.bio,
      profile_photo: publicUrl,
    })
    .eq("id", user.id)
    .select()
    .single();
  if (error) throw new Error(error.message);

  return data;
};

export function useUpdateUserProfileMutation() {
  const router = useRouter();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ dataProfile, imageProfile }) =>
      updateUserProfile({ dataProfile, imageProfile }),
    onMutate: () => {
      toast.loading("Actualizando perfil...", {
        id: "profileToast",
        duration: Infinity,
      });
    },
    onSuccess: (data) => {
      toast.success("Perfil actualizado correctamente", {
        id: "profileToast",
        duration: 3000,
      });
      queryClient.invalidateQueries(["userProfile"]);
      router.back();
    },
    onError: (error) => {
      toast.error(error.message || "Error al actualizar perfil", {
        id: "profileToast",
        duration: 3000,
      });
    },
  });
}
