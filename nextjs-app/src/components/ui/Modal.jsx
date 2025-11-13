"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { RiCloseCircleFill } from "react-icons/ri";

export default function Modal({ children }) {
  const router = useRouter();

  // Cierra el modal al presionar Escape
  useEffect(() => {
    if (!window) return;
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        router.back();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [router]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-6 sm:px-6 md:px-8">
      <div className="relative w-full max-w-md rounded-2xl bg-rich_black px-4 pb-6 pt-10 shadow-2xl sm:max-w-lg md:max-w-2xl lg:max-w-3xl">
        <button
          onClick={() => router.back()}
          className="absolute right-1 top-1 rounded-full p-1 transition "
          aria-label="Cerrar modal"
        >
          <RiCloseCircleFill className="text-3xl leading-none text-platinum" />
        </button>
        <div className="max-h-[80vh] overflow-y-auto px-1">{children}</div>
      </div>
    </div>
  );
}
