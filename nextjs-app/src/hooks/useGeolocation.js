import { useEffect, useState } from "react";
import toast from "react-hot-toast";

// define the function that finds the users geolocation
export const useGeolocation = () => {
  const [userLocation, setUserLocation] = useState(null);

  useEffect(() => {
    // if geolocation is supported by the users browser
    if (navigator.geolocation) {
      const loadingToast = toast.loading("Obteniendo ubicación...");
      // get the current users location
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // save the geolocation coordinates in two variables
          const { latitude, longitude } = position.coords;
          // update the value of userlocation variable
          setUserLocation({ latitude, longitude });
          toast.success("Ubicación obtenida", { id: loadingToast });
        },
        // if there was an error getting the users location
        (error) => {
          toast.error("No se pudo obtener la geolocalizacion");
          console.error("Error getting user location:", error);
        },
      );
    }
    // if geolocation is not supported by the users browser
    else {
      console.error("Geolocation is not supported by this browser.");
      toast.error("Navegador no compatible con geolocalizacion");
    }
  }, []);

  return userLocation;
};
