"use client";
import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import IconLocation from "../ui/IconLocation";

function LocationMarker({ onLocationSelect, initialLat, initialLng }) {
  const [position, setPosition] = useState([initialLat, initialLng]);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      if (onLocationSelect) {
        onLocationSelect(e.latlng); // manda coords al padre
      }
    },
  });

  return position === null ? null : (
    <Marker position={position} icon={IconLocation}>
      <Popup>Seleccionaste este punto</Popup>
    </Marker>
  );
}

export default function MapSelect({ initialLat, initialLng, onSelect }) {
  return (
    <MapContainer
      className="h-96 w-full rounded-xl"
      center={[initialLat, initialLng]}
      zoom={15}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <LocationMarker
        initialLat={initialLat}
        initialLng={initialLng}
        onLocationSelect={onSelect}
      />
    </MapContainer>
  );
}
