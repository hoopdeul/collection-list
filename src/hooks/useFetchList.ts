import { useEffect, useState, useCallback } from "react";

interface ListResponse<T> {
  data: T[];
}

type FetchList<T> = (signal: AbortSignal) => Promise<ListResponse<T>>;

export const useFetchList = <T>(fetchFn: FetchList<T>) => {
  const [items, setItems] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<unknown>(null);
  const [retryCount, setRetryCount] = useState(0);

  const retry = useCallback(() => {
    setRetryCount((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetchFn(controller.signal);

        setItems(response.data ?? []);
      } catch (error) {
        if (controller.signal.aborted) return;

        console.error("Ошибка загрузки списка:", error);
        setError(error);
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    void load();

    return () => {
      controller.abort();
    };
  }, [fetchFn, retryCount]);

  return {
    items,
    isLoading,
    error,
    retry
  };
};
