"use client";
import { useImageUpload } from "@/hooks/useImageUpload";
import InputPhoto from "@/components/ui/InputPhoto";
import ImgPreview from "@/components/ui/ImgPreview";
import BtnSendImageIA from "@/components/spots/BtnSendImageIA";
const FindSpotsPage = () => {
  //use the custom hook [useImageSearch] to manage the image search logic.
  const { image, preview, fileName, onImageChange } = useImageUpload();
  //implent to send user lat/lng to the flask-server
  //const [userLocation, setUserLocation] = useState(null);

  return (
    <div className="mx-3 flex h-full max-w-3xl flex-col items-center justify-start md:items-start md:pt-10  lg:mx-auto">
      {/*Title secction */}
      <h2 className="mb-4 text-center text-2xl font-bold  text-platinum sm:text-5xl md:text-start md:text-6xl">
        ¡Bienvenido! Soy una IA, Busco{" "}
        <span className="bg-gradient-to-r from-indigo-700 to-cyan-500 bg-clip-text text-2xl font-bold text-transparent md:text-3xl">
          spots inspirados en tus imágenes
        </span>
        .
      </h2>
      <div className="mb-8 flex items-center justify-between rounded-2xl">
        <p className="mx-4 text-start md:px-0">
          Para comenzar sube una fotografía y te recomendaré spots similares
          cercanos a tu ubicación.
        </p>
        <img
          src="/images/robotia.webp"
          alt="Robotia"
          className="w-24 object-cover"
          style={{ filter: "drop-shadow(0 4px 12px #06b6d4)" }}
        />
      </div>
      <InputPhoto onImageChange={onImageChange} />
      {/*if an image was uploed show a preview */}
      {preview && (
        <div className="flex w-full flex-col pb-4">
          <ImgPreview preview={preview} />
          <BtnSendImageIA image={image} preview={preview} />
        </div>
      )}
    </div>
  );
};

export default FindSpotsPage;
