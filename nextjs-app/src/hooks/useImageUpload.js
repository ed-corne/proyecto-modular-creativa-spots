// hooks/useImageUpload.js
import { useState } from "react";
import toast from "react-hot-toast";

export function useImageUpload() {
  //create image and response states
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  //function to handle the input file, change when a image is uploaded
  const onImageChange = (e) => {
    const file = e.target.files[0];
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
    const maxSize = 15 * 1024 * 1024; // 5 MB

    // Validaciones
    if (!file) {
      toast.error("No hay archivo seleccionado");
    }

    if (!allowedTypes.includes(file.type)) {
      toast.error("Solo se permiten imágenes JPG, JPEG o PNG");
      return;
    }

    if (file.size > maxSize) {
      toast.error("El tamaño máximo permitido es 15MB");
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
    setFileName(file.name);
    toast.success("Imagen cargada correctamente");
  };

  const resetUpload = () => {
    setImage(null);
    setPreview(null);
    setFileName("");
  };

  return {
    image,
    preview,
    fileName,
    onImageChange,
    resetUpload,
  };
}
