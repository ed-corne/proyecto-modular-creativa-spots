"use client";
import { createContext, useContext, useState } from "react";

// 1️ Crear el contexto
const ImageSearchContext = createContext();

// 2️ Crear el proveedor del contexto
export const ImageSearchProvider = ({ children }) => {
  const [dataResponse, setDataResponse] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [referencePhoto, setReferencePhoto] = useState(null);

  return (
    <ImageSearchContext.Provider
      value={{
        dataResponse,
        setDataResponse,
        selectedPhoto,
        setSelectedPhoto,
        referencePhoto,
        setReferencePhoto,
      }}
    >
      {children}
    </ImageSearchContext.Provider>
  );
};

// 3️ Hook personalizado para acceder al contexto fácilmente
export const useImageSearchContext = () => {
  const context = useContext(ImageSearchContext);
  console.log("Contexto en useImageSearchContext:", context);
  if (!context) {
    throw new Error(
      "useImageSearchContext debe usarse dentro de un ImageSearchProvider",
    );
  }
  return context;
};
