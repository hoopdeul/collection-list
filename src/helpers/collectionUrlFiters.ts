
import {
    CollectionFilters
} from "../types/collections";

export const emptyCollectionFilters: CollectionFilters = {
    specializations: [],
    search: "",
    isFree: null
};

const parseNumberArray = (value: string | null): number[] => {
    if (!value) return [];

    return value
        .split(",")
        .map(value => Number(value.trim()))
        .filter(value => Number.isFinite(value));
};

export const parseCollectionFilters = (
    searchParams: URLSearchParams
): CollectionFilters => {
    const isFreeParam = searchParams.get("isFree");

    return {
        specializations: parseNumberArray(
            searchParams.get("specializations")
        ),

        search: searchParams.get("titleOrDescriptionSearch") ?? "",

        isFree: isFreeParam === "true"
            ? true
            : isFreeParam === "false"
                ? false
                : null
    };
};

export const parseCollectionPage = (
    searchParams: URLSearchParams
): number => {
    const value = Number(searchParams.get("page"));

    return Number.isInteger(value) && value >= 1 ? value : 1;
};

export const serializeCollectionFilters = (
    filters: CollectionFilters
): Record<string, string> => {
    const params: Record<string, string> = {};

    if (filters.specializations.length > 0) {
        params.specializations = filters.specializations.join(",");
    }

    if (filters.search.trim()) {
        params.titleOrDescriptionSearch = filters.search.trim();
    }

    if (filters.isFree !== null) {
        params.isFree = String(filters.isFree);
    }

    return params;
};
