
import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router";

import CollectionList from "../CollectionList/CollectionList";
import CollectionSidebar from "../CollectionSidebar/CollectionSidebar";

import {
    parseCollectionFilters,
    parseCollectionPage,
    serializeCollectionFilters
} from "../../helpers/collectionUrlFiters";

import { CollectionFilters } from "../../types/collections";

import styles from "./styles.module.css";

type FilterKey = keyof CollectionFilters;

type FilterUpdater<K extends FilterKey> = (
    prev: CollectionFilters[K]
) => CollectionFilters[K];

const CollectionsPage = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    const filters = useMemo(
        () => parseCollectionFilters(searchParams),
        [searchParams]
    );

    const page = useMemo(
        () => parseCollectionPage(searchParams),
        [searchParams]
    );

    const updateFilter = useCallback(
        <K extends FilterKey>(
            key: K,
            updater: FilterUpdater<K>
        ) => {
            setSearchParams(prev => {
                const prevFilters = parseCollectionFilters(prev);
                const nextValue = updater(prevFilters[key]);

                const next = serializeCollectionFilters({
                    ...prevFilters,
                    [key]: nextValue
                });

                return next;
            }, { replace: true });
        },
        [setSearchParams]
    );

    const setPage = useCallback(
        (nextPage: number) => {
            setSearchParams(prev => {
                const next = new URLSearchParams(prev);

                if (nextPage > 1) {
                    next.set("page", String(nextPage));
                } else {
                    next.delete("page");
                }

                return next;
            }, { replace: true });
        },
        [setSearchParams]
    );

    return (
        <main className={styles.main}>
            <CollectionList
                filters={filters}
                page={page}
                setPage={setPage}
            />

            <CollectionSidebar
                filters={filters}
                updateFilter={updateFilter}
            />
        </main>
    );
};

export default CollectionsPage;
