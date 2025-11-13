"use client";
import { useState, useEffect } from "react";
import { useImageSearchContext } from "../../context/ImageSearchContext";
import { MapView } from "@/components/map";
import spotsResult from "@/utils/spotsResults";
import GoogleMapsLink from "../ui/GoogleMapsLink";

const IAGalleryItemDetails = ({ photoId }) => {
  // Buscar la imagen en el JSON
  const { selectedPhoto: photo } = useImageSearchContext();

  //const photo = spotsResult.find((p) => p.id === photoId);

  if (!photo) {
    return <p>Imagen no encontrada</p>;
  }

  return (
    <div className="flex flex-col items-center justify-center ">
      <div className="flex items-center justify-center overflow-hidden">
        <img
          src={photo.url}
          alt={photo.cosine_similarity}
          className="mx-auto mb-6 w-full rounded-xl object-contain shadow-lg"
        />
      </div>

      <span className="w-full text-start">Ubicacion</span>

      {photo.lat && photo.long ? (
        <>
          <MapView latitude={photo.lat} longitude={photo.long} />
          <div className="my-3 flex w-full items-end">
            <GoogleMapsLink lat={photo.lat} lng={photo.long} />
          </div>
        </>
      ) : (
        <span className="w-full text-start text-orange-500">
          Sin cordenadas
        </span>
      )}
    </div>
  );
};

export default IAGalleryItemDetails;
