import Link from "next/link";
const GlassAdCard = () => {
  return (
    <>
      {/* Anuncio llamativo */}
      <div className="relative  mx-8 mb-12 mt-10 max-w-3xl lg:mx-auto">
        {/* Fondo llamativo SOLO detrás del anuncio */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-40 blur-xl"></div>
        <img
          src="/images/robotia.webp"
          alt="Robotia"
          className="absolute -right-6 -top-6 z-30 w-24 rounded-xl object-cover "
        />
        {/* Caja glass */}
        <div className="relative rounded-2xl border border-white/20 bg-white/10 px-6 py-4 shadow-lg backdrop-blur-md ">
          <Link href="/find-spots" className="flex flex-col items-start gap-2">
            <h2 className="text-2xl font-bold text-white drop-shadow-lg">
              Buscador de <br className="block md:hidden" /> imagen a imagen{" "}
              <br className="block md:hidden" />
              con IA
            </h2>
            <p className="text-sm text-white/80">
              Descubre spots únicos para tus fotos
            </p>
            <p className="text-xs text-white/60">
              Usa nuestra herramienta de IA para encontrar lugares perfectos y
              generar ideas increíbles.
            </p>
            <div className="flex w-full items-center justify-between">
              <img
                src="/images/pairOfPhotos.webp"
                className=" m-1 w-20 object-cover"
              />
              {/* Botón estilo glass */}
              <button className=" mt-3 rounded-xl bg-gradient-to-r px-4  py-2 text-sm font-semibold text-white shadow-lg backdrop-blur-md  transition hover:scale-105 hover:from-indigo-500 hover:to-cyan-500">
                Probar ahora
              </button>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default GlassAdCard;
