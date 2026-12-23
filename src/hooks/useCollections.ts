
import { useEffect, useState } from "react";
import { getCollections } from "../api/apiCollections";
import { buildCollectionParams } from "../helpers/buildCollectionParams";
import { Collection, CollectionFilters } from "../types/collections";
import {
    getTotalPages,
    getNextPage,
    getPrevPage,
    clampPage
} from "../helpers/pagination";

export const COLLECTIONS_PAGE_SIZE = 10;

export const useCollections = (
    filters: CollectionFilters,
    page: number,
    setPage: (page: number) => void
) => {
    const [collections, setCollections] = useState<Collection[]>([]);
    const [totalPages, setTotalPages] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<unknown>(null);

    const specializationsKey = filters.specializations.join(",");

    useEffect(() => {
        const controller = new AbortController();

        const fetchCollections = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const response = await getCollections(
                    {
                        page,
                        limit: COLLECTIONS_PAGE_SIZE,
                        ...buildCollectionParams({
                            specializations: specializationsKey
                                ? specializationsKey.split(",").map(Number)
                                : [],
                            search: filters.search
                        })
                    },
                    controller.signal
                );

                if (controller.signal.aborted) return;

                const newTotalPages = getTotalPages(
                    response.total,
                    COLLECTIONS_PAGE_SIZE
                );

                setTotalPages(newTotalPages);

                const correctedPage = clampPage(
                    page,
                    newTotalPages
                );

                if (correctedPage !== page) {
                    setPage(correctedPage);
                    return;
                }

                setCollections(response.data);
            } catch (error) {
                if (controller.signal.aborted) return;

                console.error("Ошибка загрузки коллекций:", error);

                setError(error);
                setCollections([]);
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void fetchCollections();

        return () => {
            controller.abort();
        };
    }, [
        page,
        specializationsKey,
        filters.search,
        setPage
    ]);

    const goToNextPage = () => {
        setPage(getNextPage(page, totalPages));
    };

    const goToPrevPage = () => {
        setPage(getPrevPage(page));
    };

    const goToPage = (nextPage: number) => {
        setPage(clampPage(nextPage, totalPages));
    };

    return {
        collections,
        isLoading,
        error,
        totalPages,
        goToNextPage,
        goToPrevPage,
        goToPage
    };
};
