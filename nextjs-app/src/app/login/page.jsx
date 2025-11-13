"use client";
import { useState } from "react";
import { signInWithEmail, signinWithGoogle } from "./actions";
import CustomTitle from "@/components/ui/CustomTitle";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(null);
  const [message, setMessage] = useState("");

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    const response = await signInWithEmail(email);
    setSuccess(response.success);
    setMessage(response.message);
  };

  return (
    <div className="flex h-screen w-full items-center justify-center bg-rich_black px-4">
      {/* Contenedor del login */}
      <div className="relative z-10 w-full max-w-md rounded-2xl bg-gray-900/50 p-10 shadow-2xl backdrop-blur-xl">
        {/* Título personalizado */}
        <h1 className="mb-8 bg-gradient-to-r from-indigo-200 to-indigo-400 bg-clip-text text-center text-4xl font-bold text-transparent">
          Accede a Creativa
        </h1>

        {/* Formulario */}
        <form className="flex flex-col space-y-5" onSubmit={handleEmailLogin}>
          <label htmlFor="email" className="text-sm font-semibold text-white">
            Correo electrónico
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="tuemail@ejemplo.com"
            required
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl bg-rich_black/70 p-3 text-white placeholder-gray-400 transition-all duration-300 focus:border-cyan-400 focus:ring focus:ring-cyan-400/50"
          />
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 py-3 font-semibold text-white transition-transform duration-300 hover:scale-105"
          >
            Obtener enlace de acceso
          </button>
          {message && (
            <p
              className={`rounded-md p-2 text-center font-medium ${
                success
                  ? "bg-green-200 text-green-700"
                  : "bg-red-200 text-red-700"
              }`}
            >
              {message}
            </p>
          )}
        </form>

        {/* Divider */}
        <div className="relative my-6 flex items-center justify-center text-sm text-white">
          <span className="relative z-10 bg-gray-900 px-4">o continua con</span>
          <div className="absolute left-0 top-1/2 h-[1px] w-full bg-white/30" />
        </div>

        {/* Botón de Google */}
        <form>
          <button
            formAction={signinWithGoogle}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white px-4 py-3 text-black transition duration-300 hover:border-cyan-400"
          >
            <img
              className="h-6 w-6"
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              loading="lazy"
              alt="Google logo"
            />
            <span>Google</span>
          </button>
        </form>
      </div>
    </div>
  );
}
