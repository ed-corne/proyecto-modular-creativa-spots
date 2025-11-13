"use client";
import { useImageSearchContext } from "@/context/ImageSearchContext";
import { useGeolocation } from "./useGeolocation";
import toast from "react-hot-toast";

export function useImageSearch(image, preview) {
  const { setDataResponse, setReferencePhoto } = useImageSearchContext();
  const userLocation = useGeolocation();
  // function to send the image to the backend and receive similar images
  const handleSearchImage = async () => {
    if (!image) {
      toast.error("Selecciona una imagen antes de continuar.");
      return null; // retornamos null si no hay imagen
    }

    // Creamos la promesa del fetch
    const searchPromise = (async () => {
      const data = new FormData();
      data.set("file", image);

      // si el usuario proporcionó ubicación
      if (userLocation?.latitude && userLocation?.longitude) {
        data.set("lat", userLocation.latitude);
        data.set("long", userLocation.longitude);
      }

      const response = await fetch(process.env.NEXT_PUBLIC_SEARCH_URL, {
        method: "POST",
        body: data,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || "Error del servidor");
      }

      const res = await response.json();
      setReferencePhoto(preview);
      setDataResponse(res);
      return res; // importante para toast.promise
    })();

    // Mostramos el toast de carga, éxito o error automáticamente
    toast.promise(searchPromise, {
      loading: "Buscando imágenes...",
      success: "Búsqueda completada 🎉",
      error: "No se pudo conectar con el servidor.",
    });

    return searchPromise; // retornamos la promesa para manejar redirección si queremos
  };

  return {
    handleSearchImage,
  };
}
