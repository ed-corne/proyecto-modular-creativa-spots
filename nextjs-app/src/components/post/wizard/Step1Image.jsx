import ImagePreview from "@/components/spots/BtnSendImageIA";
import { BiSolidImageAdd } from "react-icons/bi";
import toast from "react-hot-toast";
import InputPhoto from "@/components/ui/InputPhoto";

const Step1Image = ({ wizard }) => {
  const { step, setStep, image, fileName, preview, onImageChange } = wizard;

  return (
    <div>
      <h2 className="mb-2">Selecciona una fotografía</h2>

      <InputPhoto onImageChange={onImageChange} />

      {preview && (
        <div className="my-6 flex items-center justify-center overflow-hidden rounded-xl shadow-md">
          <img
            src={preview}
            alt="Preview"
            className="max-h-96 rounded-xl object-contain"
          />
        </div>
      )}

      {preview && (
        <div className=" flex justify-end">
          <button
            disabled={!image}
            onClick={() => setStep(step + 1)}
            className="rounded-xl bg-cyan-500 px-4 py-2  text-white hover:bg-cyan-300"
          >
            Siguiente
          </button>
        </div>
      )}
    </div>
  );
};

export default Step1Image;
