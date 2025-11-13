"use client";
import "leaflet/dist/leaflet.css";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import IconLocation from "../ui/IconLocation";

const MapView = ({ latitude, longitude }) => {
  return (
    <MapContainer
      className=" h-96 w-full rounded-xl"
      center={[latitude, longitude]}
      zoom={15}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[latitude, longitude]} icon={IconLocation}>
        <Popup>Aqui hay un Spot</Popup>
      </Marker>
    </MapContainer>
  );
};

export default MapView;
