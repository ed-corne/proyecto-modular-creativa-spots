/*"use client";
import { useQuery } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";

const CommunityList = () => {
  const supabase = createClient();
  const fetchCommunities = async () => {
    const { data, error } = await supabase
      .from("communities")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw new Error(error.message);
    return data;
  };
  const { data, error, isLoading } = useQuery({
    queryKey: ["communities"],
    queryFn: fetchCommunities,
  });

  if (isLoading)
    return <div className="py-4 text-center">Loading communities...</div>;
  if (error)
    return (
      <div className="py-4 text-center text-red-500">
        Error: {error.message}
      </div>
    );

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {data?.map((community) => (
        <div
          key={community.id}
          className="group relative rounded-xl border border-gunmetal-700 bg-gradient-to-r from-gunmetal-400 to-gunmetal-500 p-6 shadow-lg"
        >
          <Link href={`/communities/${community.id}`}>
            <span className="text-3xl font-semibold text-white transition-colors group-hover:text-charcoal-600">
              {community.name}
            </span>
          </Link>
          <p className="mt-3 line-clamp-3 text-gray-300">
            {community.description}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CommunityList;
*/
