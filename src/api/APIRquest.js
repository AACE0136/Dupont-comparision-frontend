import { useEffect, useState } from "react";

export const APIRquest = (apiFunc, dependencies = []) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      setLoading(true);
      setData(null); 
      setError(null);
      try {
        const response = await apiFunc();
        if (active) setData(response.data);
      } catch (err) {
        if (active) setError(err);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, dependencies);

  return { data, loading, error };
};
