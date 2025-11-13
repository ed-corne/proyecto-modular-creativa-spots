"use client";
import { useState, useEffect } from "react";
import { MapSelect } from "@/components/map";
import { usePostWizard } from "@/hooks/usePostWizard";
import useUser from "@/hooks/useUser";
import { useGeolocation } from "@/hooks/useGeolocation";
import { FaLocationDot } from "react-icons/fa6";

const Step3Location = ({ wizard }) => {
  const userLocation = useGeolocation();

  useEffect(() => {
    if (userLocation) {
      setLatitude(userLocation.latitude);
      setLength(userLocation.longitude);
    }
  }, [userLocation]);

  const {
    step,
    setStep,
    latitude,
    setLatitude,
    length,
    setLength,
    handleSubmit,
    isPending,
  } = wizard;
  const { user } = useUser();

  return (
    <div>
      <h2 className="mb-2 ">Ubicación</h2>
      <span className="text-xs text-gray-300">
        Muévete por el mapa para seleccionar la ubicación del spot.
      </span>
      {userLocation ? (
        <MapSelect
          initialLat={userLocation?.latitude}
          initialLng={userLocation?.longitude}
          onSelect={(pos) => {
            setLatitude(pos.lat);
            setLength(pos.lng);
          }}
        />
      ) : (
        <div className="flex h-96 w-full items-center justify-center rounded-xl bg-gunmetal">
          <p>Obteniendo ubicación...</p>
        </div>
      )}

      {/* Vista previa de coordenadas */}
      {latitude && length && (
        <div className="mt-3 flex items-center gap-3 ">
          <FaLocationDot className="text-2xl text-red-600" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">Ubicación actual</span>
            <span className="text-xs text-gray-300">
              Lat: {latitude}, Lng: {length}
            </span>
          </div>
        </div>
      )}

      <div className="mt-4 flex justify-between">
        <button
          onClick={() => setStep(step - 1)}
          className="rounded-xl bg-platinum-300 px-4 py-2  text-white hover:bg-platinum-400"
        >
          Atrás
        </button>
        <button
          onClick={() => handleSubmit(user.id)}
          disabled={!latitude || !length || isPending}
          className="rounded-xl bg-emerald-600 px-4 py-2  text-white hover:bg-emerald-500"
        >
          {isPending ? "Publicando..." : "Publicar"}
        </button>
      </div>
    </div>
  );
};

export default Step3Location;
