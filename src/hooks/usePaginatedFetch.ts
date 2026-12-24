import { useEffect, useState } from "react";
import {
    getTotalPages,
    getNextPage,
    getPrevPage,
    clampPage
} from "../helpers/pagination";

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
}

interface UsePaginatedFetchOptions<T, P> {
    page: number;
    pageSize: number;
    setPage: (page: number) => void;
    params: P;
    fetchFn: (
        page: number,
        limit: number,
        params: P,
        signal: AbortSignal
    ) => Promise<PaginatedResponse<T>>;
}

export const usePaginatedFetch = <T, P>({
    page,
    pageSize,
    setPage,
    params,
    fetchFn
}: UsePaginatedFetchOptions<T, P>) => {
    const [items, setItems] = useState<T[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    useEffect(() => {
        const controller = new AbortController();

        const load = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await fetchFn(
                    page,
                    pageSize,
                    params,
                    controller.signal
                );

                if (controller.signal.aborted) return;

                const newTotalPages = getTotalPages(
                    response.total,
                    pageSize
                );

                setTotalPages(newTotalPages);

                const correctedPage = clampPage(page, newTotalPages);

                if (correctedPage !== page) {
                    setPage(correctedPage);
                    return;
                }

                setItems(response.data);
            } catch (err) {
                if (controller.signal.aborted) return;

                console.error("Ошибка загрузки списка:", err);
                setError(err);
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
    }, [page, pageSize, params, fetchFn, setPage]);

    return {
        items,
        isLoading,
        error,
        totalPages,
        goToNextPage: () => setPage(getNextPage(page, totalPages)),
        goToPrevPage: () => setPage(getPrevPage(page)),
        goToPage: (nextPage: number) =>
            setPage(clampPage(nextPage, totalPages))
    };
};