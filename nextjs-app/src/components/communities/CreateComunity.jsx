/*"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

const CreateCommunity = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const router = useRouter();
  const queryClient = useQueryClient();
  const supabase = createClient();

  const createCommunity = async (community) => {
    const { error, data } = await supabase
      .from("communities")
      .insert(community);

    if (error) throw new Error(error.message);
    return data;
  };

  const { mutate, isPending, isError } = useMutation({
    mutationFn: createCommunity,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["communities"] });
      router.push("/communities");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate({ name, description });
  };
  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4">
      <h2 className="mb-6 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-center text-6xl font-bold text-transparent">
        Create New Community
      </h2>
      <div>
        <label htmlFor="name" className="mb-2 block font-medium">
          Community Name
        </label>
        <input
          type="text"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded border border-white/10 bg-transparent p-2"
          required
        />
      </div>
      <div>
        <label htmlFor="description" className="mb-2 block font-medium">
          Description
        </label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full rounded border border-white/10 bg-transparent p-2"
          rows={3}
        />
      </div>
      <button
        type="submit"
        className="cursor-pointer rounded bg-purple-500 px-4 py-2 text-white"
      >
        {isPending ? "Creating..." : "Create Community"}
      </button>
      {isError && <p className="text-red-500">Error creating community.</p>}
    </form>
  );
};

export default CreateCommunity;*/
