import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useImageUpload } from "@/hooks/useImageUpload";
import { createNewPost as createPostService } from "@/services/postService";
import toast from "react-hot-toast";

export const usePostWizard = () => {
  // Estado del wizard
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [latitude, setLatitude] = useState("");
  const [length, setLength] = useState("");
  const [postId, setPostId] = useState(null);

  const [status, setStatus] = useState(null); // 'success' | 'error'

  // Imagen
  const { image, fileName, preview, onImageChange, resetUpload } =
    useImageUpload();

  // Mutación para crear post usando la función del service
  const { mutate: submitPost, isLoading: isPending } = useMutation({
    mutationFn: ({ post, userId, imageFile }) =>
      createPostService({ post, userId, imageFile }),
    onMutate: () => {
      toast.loading("Publicando post...", {
        id: "postToast",
        duration: Infinity,
      });
    },
    onSuccess: (data) => {
      setStatus("success");
      setStep(4); // Ir al step de resultado
      resetUpload();
      setPostId(data.id);
      toast.success("Post publicado correctamente", {
        id: "postToast",
        duration: 3000,
      });
    },
    onError: () => {
      setStatus("error");
      setStep(4);
      toast.error("No se pudo publicar el post", {
        id: "postToast",
        duration: 3000,
      });
    },
  });

  // Función que llamas desde Step3 al hacer clic en "Publicar"
  const handleSubmit = (userId) => {
    submitPost({
      post: { title, content, latitude, length },
      userId,
      imageFile: image,
    });
  };

  return {
    step,
    setStep,
    title,
    setTitle,
    content,
    setContent,
    latitude,
    setLatitude,
    length,
    setLength,
    status,
    setStatus,
    image,
    fileName,
    preview,
    onImageChange,
    resetUpload,
    handleSubmit,
    isPending,
    postId,
    setPostId,
  };
};
