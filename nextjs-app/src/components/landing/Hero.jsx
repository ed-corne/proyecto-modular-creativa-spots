"use client";
import { useEffect, useState } from "react";
import {
  HiOutlineArrowRight,
  HiOutlinePlay,
  HiOutlineSparkles,
} from "react-icons/hi2";
import BtnLogIn from "../ui/BtnLogIn";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMouseMove(e) {
      setMousePosition({ x: e.clientX, y: e.clientY });
    }

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20 lg:px-8">
      {/* Fondo dinámico */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(99, 102, 255, 0.15), transparent 40%)`,
        }}
      />

      {/* Efectos decorativos */}
      <div className="absolute left-4 top-20 h-48 w-48 animate-pulse rounded-full bg-indigo-600/10 blur-3xl sm:left-10 sm:h-72 sm:w-72" />
      <div className="absolute bottom-20 right-4 h-64 w-64 animate-pulse rounded-full bg-cyan-400/10 blur-3xl delay-1000 sm:right-10 sm:h-96 sm:w-96" />

      <div className="relative mx-auto w-full max-w-7xl text-center">
        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-6 text-center sm:gap-8 lg:grid lg:grid-cols-2 lg:gap-12 lg:text-left">
          {/* Texto principal */}
          <div>
            <div className="animate-in slide-in-from-bottom mb-4 inline-flex items-center space-x-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-2 duration-700 sm:mb-6 sm:px-4">
              <HiOutlineSparkles className="h-4 w-4 text-indigo-400" />
              <span className="text-xs text-indigo-300 sm:text-sm">
                Bienvenido a Creativa
              </span>
            </div>

            <h1 className="animate-in slide-in-from-bottom mb-4 text-5xl font-semibold leading-tight delay-100 duration-700 sm:mb-6 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
              <span className="mb-1 block bg-gradient-to-r from-white via-indigo-400 to-cyan-300 bg-clip-text text-transparent sm:mb-2">
                Descubre los mejores
              </span>
              <span className="mb-1 block bg-gradient-to-r from-cyan-400 via-cyan-300 to-cyan-200 bg-clip-text text-transparent sm:mb-2">
                Spots para fotos
              </span>
              <span className="mb-1 block bg-gradient-to-r from-white via-indigo-400 to-cyan-300 bg-clip-text text-transparent sm:mb-2">
                cerca de ti
              </span>
            </h1>

            <p className="text-md animate-in slide-in-from-bottom mx-auto mb-6 max-w-2xl leading-relaxed text-gray-300 delay-200 duration-700 sm:mb-8 sm:text-base lg:mx-0 lg:text-lg">
              Explora los mejores lugares para fotografiar, comparte tus
              capturas y inspírate con otros creadores.
            </p>

            {/* Botones */}
            <div className="animate-in slide-in-from-bottom mb-8 flex flex-col items-center justify-center gap-3 delay-300 duration-700 sm:mb-12 sm:flex-row sm:gap-4 lg:justify-start">
              <BtnLogIn />
            </div>
          </div>

          {/* Imagen Hero */}
          <div className="relative order-2 w-full">
            <div className="relative h-[350px] overflow-hidden rounded-xl border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur-xl sm:rounded-2xl sm:p-4 lg:h-[450px]">
              <img
                src="/images/mapCam.png"
                alt="Imagen Hero"
                className="h-full w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
