"use client";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import PostsGallery from "../Gallery/PostsGallery";
import { RiSearchFill, RiSearchLine, RiImageLine } from "react-icons/ri";
import toast from "react-hot-toast";
import Tabs from "../ui/Tabs";

const SearchInput = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState({ posts: [], users: [] });
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("spots");
  const [hasSearched, setHasSearched] = useState(false);
  const tabs = [
    { label: "Spots", key: "spots" },
    { label: "Usuarios", key: "users" },
  ];

  const handleSearch = async () => {
    if (query) {
      const supabase = createClient();
      setLoading(true);
      setHasSearched(true);
      setResults({ posts: [], users: [] });

      await toast
        .promise(
          Promise.all([
            supabase
              .from("posts")
              .select("*, photos(*)")
              .ilike("title", `%${query}%`),
            supabase
              .from("profiles")
              .select("*")
              .ilike("username", `%${query}%`),
          ]),
          {
            loading: "Buscando...",
            success: "Resultados cargados",
            error: "Ocurrió un error al buscar",
          },
        )
        .then(([{ data: posts }, { data: users }]) => {
          setResults({
            posts: posts || [],
            users: users || [],
          });
        })
        .catch((err) => {
          console.error(err);
          setResults({ posts: [], users: [] });
        })
        .finally(() => {
          setLoading(false);
        });
    }
  };

  return (
    <div>
      <div className="flex w-full  items-center justify-center gap-2">
        <form
          className="relative max-w-3xl flex-1"
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch();
          }}
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por título o correo..."
            className="my-3 w-full rounded-xl bg-gunmetal px-4 py-3 pr-12 text-white outline-none focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400"
          />
          <button
            type="submit"
            className="absolute right-1 top-1/2 -translate-y-1/2 rounded-xl bg-cyan-500 p-3 text-white shadow-md transition-all duration-200 hover:bg-cyan-400"
            disabled={loading}
          >
            {loading ? <RiSearchFill size={20} /> : <RiSearchLine size={20} />}
          </button>
        </form>
      </div>

      {/* Tabs */}
      {hasSearched && (
        <Tabs
          tabs={tabs}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          className="mt-8"
        />
      )}

      {/* Results */}
      <div className="mt-8">
        {activeTab === "spots" && results.posts.length > 0 && (
          <div>
            <h3 className="mb-2 text-2xl font-semibold">Spots encontrados</h3>
            <PostsGallery posts={results.posts} />
          </div>
        )}

        {activeTab === "users" && results.users.length > 0 && (
          <div>
            <h3 className="mb-8 text-2xl font-semibold">
              Usuarios encontrados
            </h3>
            <ul className="list-disc pl-6">
              {results.users.map((user) => (
                <li
                  key={user.id}
                  className="list-none rounded-md p-3 px-4 hover:bg-charcoal-200 "
                >
                  <Link
                    href={`/user/${user.id}`}
                    className="relative z-10 block"
                  >
                    <div className="flex items-center gap-6">
                      <img
                        src={user.profile_photo}
                        alt="profile_photo"
                        className="w-12 rounded-full"
                      />
                      <span className="text-xl text-charcoal-700">
                        {user.username}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Mensaje si no hay resultados */}
        {!loading &&
          ((activeTab === "spots" && results.posts.length === 0) ||
            (activeTab === "users" && results.users.length === 0)) &&
          query !== "" &&
          hasSearched && (
            <p className="mt-6 text-gray-500">No se encontraron resultados.</p>
          )}
      </div>
    </div>
  );
};

export default SearchInput;
