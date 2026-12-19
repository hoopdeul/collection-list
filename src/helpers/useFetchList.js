import { useEffect, useState, useCallback } from "react";

export const useFetchList = (fetchFn) => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    setRetryCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isActual = true;

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchFn();

        if (!isActual) return;

        setItems(data?.data ?? []);
      } catch (error) {
        if (!isActual) return;

        console.error("Ошибка загрузки списка:", error);
        setError(error);
        setItems([]);
      } finally {
        if (isActual) {
          setIsLoading(false);
        }
      }
    };

    load();

    return () => {
      isActual = false;
    };
  }, [fetchFn, retryCount]);

  return {
    items,
    isLoading,
    error,
    retry
  };
};
