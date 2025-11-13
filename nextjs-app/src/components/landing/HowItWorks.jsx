"use client";

import {
  HiOutlinePhotograph,
  HiOutlineMap,
  HiOutlineStar,
} from "react-icons/hi";

const steps = [
  {
    title: "Sube tu imagen de referencia",
    description:
      "Selecciona o toma una foto que represente el estilo o lugar que quieres encontrar.",
    icon: <HiOutlinePhotograph className="h-8 w-8 text-indigo-400" />,
  },
  {
    title: "Descubre spots similares",
    description:
      "Nuestra IA analiza tu imagen y encuentra lugares geolocalizados con un estilo o composición similar.",
    icon: <HiOutlineMap className="h-8 w-8 text-cyan-400" />,
  },
  {
    title: "Explora y guarda tus favoritos",
    description:
      "Visualiza los spots recomendados, guarda tus favoritos y comparte tus hallazgos con la comunidad.",
    icon: <HiOutlineStar className="h-8 w-8 text-indigo-500" />,
  },
];

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative px-6 py-16 sm:px-10 sm:py-44 lg:px-16"
    >
      <div className="relative z-10">
        <div className="mb-12 text-center sm:mb-16 lg:mb-20">
          <h2 className="mb-4 text-5xl font-bold sm:mb-6 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Cómo funciona
            </span>
            <br />
            <span className="bg-gradient-to-b from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
              Busca spots fotográficos con IA
            </span>
          </h2>
        </div>

        <div className="mx-auto mb-12 max-w-6xl text-center sm:mb-16">
          <p className="mx-auto max-w-2xl text-lg text-gray-300 sm:text-xl">
            Usa nuestra IA para encontrar spots fotográficos similares a tu
            imagen de referencia. ¡Solo sube una foto y deja que Creativa haga
            la magia!
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center rounded-2xl border border-gray-700/50 bg-gray-800/50 p-6 text-center backdrop-blur-sm transition-all duration-300 hover:border-indigo-500/50"
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="mb-2 text-2xl font-semibold text-white sm:text-xl lg:text-2xl">
                {step.title}
              </h3>
              <p className="text-base text-gray-300 sm:text-sm lg:text-base">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
