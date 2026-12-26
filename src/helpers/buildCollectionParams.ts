
import {
    CollectionFilters,
    CollectionParams
} from "../types/collections";

export const buildCollectionParams = (
    filters: CollectionFilters
): CollectionParams => ({
    ...(filters.specializations.length > 0 && {
        specializations: filters.specializations
    }),

    ...(filters.search.trim().length > 0 && {
        titleOrDescriptionSearch: filters.search.trim()
    }),

    ...(filters.isFree !== null && {
        isFree: filters.isFree
    })
});
