import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

type FilterKey<F> = keyof F;

type FilterUpdater<F, K extends FilterKey<F>> = (
    prev: F[K]
) => F[K];

export interface UrlFiltersConfig<F> {
    parseFilters: (params: URLSearchParams) => F;
    serializeFilters: (filters: F) => Record<string, string>;
    parsePage: (params: URLSearchParams) => number;
    /** Сбрасывать ли страницу при изменении фильтров. По умолчанию true. */
    resetPageOnFilterChange?: boolean;
}

export const useUrlFilters = <F>({
    parseFilters,
    serializeFilters,
    parsePage,
    resetPageOnFilterChange = true
}: UrlFiltersConfig<F>) => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters = useMemo(
        () => parseFilters(searchParams),
        [parseFilters, searchParams]
    );

    const page = useMemo(
        () => parsePage(searchParams),
        [parsePage, searchParams]
    );

    const updateFilter = useCallback(
        <K extends FilterKey<F>>(
            key: K,
            updater: FilterUpdater<F, K>
        ) => {
            setSearchParams(
                prev => {
                    const prevFilters = parseFilters(prev);
                    const nextValue = updater(prevFilters[key]);

                    const next = serializeFilters({
                        ...prevFilters,
                        [key]: nextValue
                    });

                    if (!resetPageOnFilterChange) {
                        const prevPage = prev.get("page");
                        if (prevPage) next.page = prevPage;
                    }

                    return next;
                },
                { replace: true }
            );
        },
        [parseFilters, serializeFilters, setSearchParams, resetPageOnFilterChange]
    );

    const setPage = useCallback(
        (nextPage: number) => {
            setSearchParams(
                prev => {
                    const next = new URLSearchParams(prev);

                    if (nextPage > 1) {
                        next.set("page", String(nextPage));
                    } else {
                        next.delete("page");
                    }

                    return next;
                },
                { replace: true }
            );
        },
        [setSearchParams]
    );

    return {
        filters,
        page,
        updateFilter,
        setPage
    };
};