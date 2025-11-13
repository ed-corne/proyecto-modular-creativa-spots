"use client";
import PostsGallery from "@/components/Gallery/PostsGallery";
import UserCard from "@/components/user/UserCard";
import { usePostByUser } from "@/services/getPostByUser";
import { useState } from "react";
import Tabs from "@/components/ui/Tabs";
import { useSavedPosts } from "@/services/getSavedPost";

const ProfileByIdPage = ({ params }) => {
  const { id } = params;

  const { data: myPosts, error, isLoading } = usePostByUser(id);
  const {
    data: savedSpots,
    error: savedSpotsError,
    isLoading: savedSpotsIsLoading,
  } = useSavedPosts(id);
  const [activeTab, setActiveTab] = useState("myPosts");
  const tabs = [
    { label: "Mis publicaciones", key: "myPosts" },
    { label: "Spots Guardados", key: "savedSpots" },
  ];

  return (
    <>
      {myPosts ? (
        <div className="flex flex-col gap-6 px-3 md:pt-10 lg:mx-auto">
          <UserCard userId={id} isLogedUser={false} />
          <Tabs
            tabs={tabs}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            className="mt-8"
          />
          {activeTab === "myPosts" && <PostsGallery posts={myPosts} />}
          {activeTab === "savedSpots" && <PostsGallery posts={savedSpots} />}
        </div>
      ) : (
        <p className="text-gray-400">Cargando perfil...</p>
      )}
    </>
  );
};

export default ProfileByIdPage;
