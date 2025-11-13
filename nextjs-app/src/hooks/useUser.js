import { useEffect, useState } from "react";
import { createClient } from "@/utils/supabase/client";

const useUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    const getUser = async () => {
      const { data, error } = await supabase.auth.getUser();
      if (error) {
        console.error("Error getting user:", error.message);
      } else {
        setUser(data?.user || null);
      }
      setLoading(false);
    };
    getUser();
  }, []);

  return { user, loading };
};

export default useUser;
