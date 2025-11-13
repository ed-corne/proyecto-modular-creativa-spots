"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useImageSearch } from "@/hooks/useImageSearch";

const BtnSendImageIA = ({ image, preview }) => {
  const { handleSearchImage } = useImageSearch(image, preview);
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const tryCatchSearchImage = async () => {
    setLoading(true);
    try {
      const result = await handleSearchImage();
      if (result) {
        // redirige automáticamente al completar la búsqueda
        router.push("/spots");
      }
    } catch (err) {
      console.error(err);
      // el toast ya muestra el error
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={tryCatchSearchImage}
      className="mt-4 rounded-md bg-indigo-500
       px-6 py-2  text-center  font-medium text-platinum transition-transform duration-300  hover:bg-gradient-to-r hover:from-indigo-500 hover:to-cyan-500"
      disabled={loading} // evita que el usuario haga clic mientras carga
      style={{ filter: "drop-shadow(0 4px 12px #6366F1)" }}
    >
      {loading ? "Buscando..." : "Buscar Spots"}
    </button>
  );
};

export default BtnSendImageIA;
