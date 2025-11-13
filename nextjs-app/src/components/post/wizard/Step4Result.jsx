import { usePostWizard } from "@/hooks/usePostWizard";
import Link from "next/link";

const Step4Result = ({ wizard }) => {
  const {
    status,
    setStep,
    resetUpload,
    postId,
    setTitle,
    setContent,
    setLatitude,
    setLength,
  } = wizard;

  const handleReset = () => {
    setStep(1);
    setTitle("");
    setContent("");
    setLatitude("");
    setLength("");
    resetUpload();
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 px-4 py-8">
      {status === "success" ? (
        <>
          <p className="text-center text-2xl font-bold text-green-500">
            ¡Post creado exitosamente!
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            {postId && (
              <Link
                href={`/post/${postId}`}
                className="rounded-xl bg-indigo-600 px-6 py-2 text-white transition hover:bg-indigo-500"
              >
                Ver post
              </Link>
            )}

            <button
              onClick={handleReset}
              className="rounded-xl bg-platinum-300 px-6 py-2 text-white transition hover:bg-platinum-400"
            >
              Crear otro post
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="text-center text-2xl font-bold text-red-500">
            Ocurrió un error al crear el post.
          </p>
          <button
            onClick={handleReset}
            className="rounded-xl bg-platinum-300 px-6 py-2 text-white transition hover:bg-platinum-400"
          >
            Crear otro post
          </button>
        </>
      )}
    </div>
  );
};

export default Step4Result;
