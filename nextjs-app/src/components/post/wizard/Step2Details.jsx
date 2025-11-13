import { usePostWizard } from "@/hooks/usePostWizard";
import toast from "react-hot-toast";

const Step2Details = ({ wizard }) => {
  const { step, setStep, title, setTitle, content, setContent, preview } =
    wizard;

  const validateInputs = () => {
    if (!title.trim()) {
      toast("Es necesario agregar un título", { icon: "ℹ️" });
      return;
    }
    if (!content.trim()) {
      toast("Es necesario agregar una descripción", { icon: "ℹ️" });
      return;
    }

    setStep(step + 1);
  };

  return (
    <div>
      <h2 className="mb-2 ">Detalles</h2>
      <div className="my-6 flex  items-center justify-center overflow-hidden rounded-xl shadow-md">
        <img
          src={preview}
          alt="Preview"
          className="max-h-96 w-48 rounded-xl object-contain"
        />
      </div>
      <div className="mb-2">
        <label>Título</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full rounded border border-white/10 bg-transparent p-2 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          required
          placeholder="Tema del spot"
        />
      </div>

      <div className="mb-2">
        <label>Descripción</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
          className="w-full rounded border border-white/10 bg-transparent p-2 focus:border-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300"
          required
          placeholder="Agrega una descripción, recomendaciones para ir, menciona la seguridad, requisitos, etc."
        />
      </div>

      <div className="mt-4 flex justify-between">
        <button
          onClick={() => setStep(step - 1)}
          className="rounded-xl bg-platinum-300 px-4 py-2  text-white hover:bg-platinum-400"
        >
          Atrás
        </button>
        <button
          onClick={validateInputs}
          className="rounded-xl bg-cyan-500 px-4 py-2  text-white hover:bg-cyan-300"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};

export default Step2Details;
