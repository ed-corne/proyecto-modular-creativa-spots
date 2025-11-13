"use client";
import IAGallery from "@/components/Gallery/IAGallery";
import CustomTitle from "@/components/ui/CustomTitle";
import ImgPreview from "@/components/ui/ImgPreview";
import { useImageSearchContext } from "@/context/ImageSearchContext";
import { useState } from "react";

const Spots = () => {
  const { dataResponse, referencePhoto } = useImageSearchContext();
  const [loading, setLoading] = useState(true);

  // Si dataResponse es null o undefined, mostramos un mensaje de carga
  if (!dataResponse) {
    return <p>Loading images...</p>;
  }

  return (
    <div className="px-3">
      <CustomTitle> Lugares encontrados</CustomTitle>
      <div className="flex flex-col items-center justify-start justify-self-center rounded-2xl bg-rich_black/40 shadow-md md:max-w-3xl md:flex-row-reverse">
        <div className="flex items-center">
          <span className="text-md text-gray-300">
            He analizado tu foto de referencia y generado una lista de spots que
            podrían inspirarte.
          </span>

          <img
            src="/images/robotia.webp"
            alt="Robotia"
            className="mx-1 w-32 object-cover"
            style={{ filter: "drop-shadow(0 4px 12px #06b6d4)" }}
          />
        </div>
        {referencePhoto && (
          <div className="px-12">
            <span className="text-sm text-platinum-400 ">
              Foto de referencia
            </span>
            <ImgPreview
              preview={referencePhoto}
              marginY="mt-1 mb-4"
              justify="justify-start"
            />
          </div>
        )}
      </div>

      <hr className="border-gray-600" />
      <IAGallery images={dataResponse.results} />
    </div>
  );
};

export default Spots;
