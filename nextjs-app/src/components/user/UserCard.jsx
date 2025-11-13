"use client";
import { useUserProfile } from "@/services/getUserProfile";
import toast from "react-hot-toast";
import CustomTitle from "../ui/CustomTitle";
import { RiInstagramLine } from "react-icons/ri";
import { RiLink } from "react-icons/ri";
import { TbEdit } from "react-icons/tb";
import Link from "next/link";
import { FaUser } from "react-icons/fa";
import { useRouter } from "next/navigation";
import FollowUserBtn from "./FollowUserBtn";

export default function UserCard({ userId, isLogedUser }) {
  const router = useRouter();
  const { data: profile, error, isLoading } = useUserProfile(userId);
  if (isLoading) {
    return <p className="text-gray-400">Cargando perfil...</p>;
  }

  if (error) {
    toast.error(error.message || "Error al obtener el perfil");
    return <p className="text-red-400">Error: {error.message}</p>;
  }

  if (!profile && !isLoading) {
    toast.error("No hay sesión activa");
    return <p>No hay sesión activa.</p>;
  }

  return (
    <div className="flex w-full justify-center">
      <div className="relative mt-24 max-w-3xl ">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2">
          {profile.profile_photo ? (
            <img
              src={profile.profile_photo}
              alt="Foto de perfil"
              className="h-48 w-48 rounded-2xl object-cover shadow-2xl outline outline-8 outline-rich_black"
            />
          ) : (
            <div className="flex h-48 w-48 items-center justify-center rounded-2xl bg-gunmetal object-cover shadow-2xl outline outline-8 outline-rich_black">
              <FaUser className="h-32 w-32" />
            </div>
          )}
        </div>

        <div className=" flex flex-col items-center rounded-3xl border-b-4 border-cyan-400 bg-gradient-to-b from-gunmetal/60 to-gunmetal p-6 pt-32 text-center text-white shadow-xl">
          {isLogedUser && (
            <Link
              href="/profile/edit"
              className="absolute right-4 top-4 cursor-pointer text-white hover:text-cyan-400"
            >
              <TbEdit size={24} />
            </Link>
          )}
          {!isLogedUser && (
            <>
              <button
                onClick={() => {
                  // Cierra el modal manualmente

                  router.replace(`/profile/${userId}`, { scroll: true });
                  router.refresh();
                }}
                className="text-sm text-platinum-400 hover:text-cyan-400 "
              >
                Ver perfil
              </button>
            </>
          )}

          <CustomTitle>{profile.name || "Usuario"}</CustomTitle>
          <span className="mt-1 text-gray-400">@{profile.username}</span>
          <FollowUserBtn followingId={userId} />
          {profile.bio && <p className="mt-3 text-sm ">{profile.bio}</p>}
          <span className="mt-3 text-sm text-gray-400">{profile.email}</span>
          <div className="mt-4 flex gap-2">
            {profile.instagram_user && (
              <a
                href={"https://www.instagram.com/" + profile.instagram_user}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto flex w-max items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
              >
                <RiInstagramLine className="text-pink-400" />@
                {profile.instagram_user}
              </a>
            )}

            {profile.web_site_url && (
              <a
                href={profile.web_site_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mx-auto flex w-max items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
              >
                <RiLink className="text-blue-300" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
