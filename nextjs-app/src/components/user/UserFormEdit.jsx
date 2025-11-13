"use client";

import { useState, useEffect } from "react";
import { useUserProfile } from "@/services/getUserProfile";
import { useUpdateUserProfileMutation } from "@/services/updateUserProfile";
import { useImageUpload } from "@/hooks/useImageUpload";
import InputPhoto from "../ui/InputPhoto";
import ImgPreview from "../ui/ImgPreview";
import Modal from "../ui/Modal";
import CustomInput from "../ui/CustomInput";
import { RiInstagramLine, RiMapPin2Line, RiCalendarLine } from "react-icons/ri";
import { RiLink } from "react-icons/ri";
import { createClient } from "@/utils/supabase/client";

const UserFormEdit = () => {
  const supabase = createClient();
  const [userId, setUserId] = useState(null);
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUserId(data?.user?.id || null);
    };
    getUser();
  }, []);

  const { data: initialProfile, isLoading: loadingInitialProfile } =
    useUserProfile(userId);
  const { mutate: updateProfile, isLoading: saving } =
    useUpdateUserProfileMutation();
  const { image, fileName, preview, onImageChange, resetUpload } =
    useImageUpload();

  // Estados locales
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [instagramUser, setInstagramUser] = useState("");
  const [webSiteUrl, setWebSiteUrl] = useState("");
  const [bio, setBio] = useState("");

  // Inicializar estados cuando llega el perfil
  useEffect(() => {
    if (initialProfile) {
      setName(initialProfile.name || "");
      setUsername(initialProfile.username || "");
      setInstagramUser(initialProfile.instagram_user || "");
      setWebSiteUrl(initialProfile.web_site_url || "");
      setBio(initialProfile.bio || "");
    }
  }, [initialProfile]);

  const handleSave = () => {
    updateProfile({
      dataProfile: {
        name,
        username,
        instagram_user: instagramUser,
        web_site_url: webSiteUrl,
        bio,
      },
      imageProfile: image ? image : null,
    });
  };

  if (loadingInitialProfile) return <p>Cargando perfil...</p>;

  return (
    <div className="mx-auto flex max-w-md flex-col gap-4">
      <label className="mb-1 text-xs text-gray-300">Foto de perfil</label>
      <InputPhoto onImageChange={onImageChange} />
      {preview && <ImgPreview preview={preview} />}
      <CustomInput
        label="Nombre"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Nombre"
      />
      <CustomInput
        label="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Usuario de CREATIVA"
      />
      <CustomInput
        label="Biografía"
        value={bio}
        onChange={(e) => setBio(e.target.value)}
        placeholder="Biografía"
        as="textarea"
        rows={4} // si quieres un textarea más grande
      />
      <div className="flex gap-2">
        <div className="flex w-1/2 items-center gap-2">
          <RiInstagramLine className="h-8 w-8 text-pink-400" />
          <CustomInput
            value={instagramUser}
            onChange={(e) => setInstagramUser(e.target.value)}
            placeholder="Usuario de Instagram"
          />
        </div>
        <div className="flex w-1/2 items-center gap-2">
          <RiLink className="h-8 w-8 text-blue-300" />
          <CustomInput
            value={webSiteUrl}
            onChange={(e) => setWebSiteUrl(e.target.value)}
            placeholder="Sitio web"
          />
        </div>
      </div>

      <button
        onClick={handleSave}
        disabled={saving}
        className="rounded-xl bg-cyan-500 px-4 py-2  text-white hover:bg-cyan-300"
      >
        {saving ? "Guardando..." : "Guardar"}
      </button>
    </div>
  );
};

export default UserFormEdit;
