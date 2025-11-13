import { TbMapSearch } from "react-icons/tb";

const GoogleMapsLink = ({ lat, lng }) => {
  const href = `https://www.google.com/maps?q=${lat},${lng}`;

  return (
    <div className="flex items-center justify-center">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-x-2 rounded-xl bg-indigo-600 px-4 py-2 text-white no-underline hover:bg-indigo-500"
      >
        <TbMapSearch />
        Ver en Google Maps
      </a>
    </div>
  );
};

export default GoogleMapsLink;
