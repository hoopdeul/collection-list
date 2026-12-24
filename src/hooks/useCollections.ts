import { useMemo } from "react";
import { getCollections } from "../api/apiCollections";
import { buildCollectionParams } from "../helpers/buildCollectionParams";
import { Collection, CollectionFilters } from "../types/collections";
import { usePaginatedFetch } from "./usePaginatedFetch";

export const COLLECTIONS_PAGE_SIZE = 10;

export const useCollections = (
    filters: CollectionFilters,
    page: number,
    setPage: (page: number) => void
) => {
    const specializationsKey = filters.specializations.join(",");

    const params = useMemo(
        () =>
            buildCollectionParams({
                specializations: specializationsKey
                    ? specializationsKey.split(",").map(Number)
                    : [],
                search: filters.search
            }),
        [specializationsKey, filters.search]
    );

    const { items, ...rest } = usePaginatedFetch<Collection, typeof params>({
        page,
        pageSize: COLLECTIONS_PAGE_SIZE,
        setPage,
        params,
        fetchFn: getCollections
    });

    return {
        collections: items,
        ...rest
    };
};