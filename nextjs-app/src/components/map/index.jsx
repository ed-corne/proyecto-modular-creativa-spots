import dynamic from "next/dynamic";
// ¡IMPORTANTE! desactivar el SSR para evitar error con window
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
});
const MapSelect = dynamic(() => import("./MapSelect"), { ssr: false });

export { MapView, MapSelect };
