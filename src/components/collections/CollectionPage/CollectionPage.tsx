import CollectionList from "../CollectionList/CollectionList";
import CollectionSidebar from "../CollectionSidebar/CollectionSidebar";
import {
    parseCollectionFilters,
    parseCollectionPage,
    serializeCollectionFilters
} from "../../../helpers/collectionUrlFiters";
import { useUrlFilters } from "../../../hooks/useUrlFilters";
import { CollectionFilters } from "../../../types/collections";
import styles from "./styles.module.css";

const CollectionsPage = () => {
    const { filters, page, updateFilter, setPage } =
        useUrlFilters<CollectionFilters>({
            parseFilters: parseCollectionFilters,
            serializeFilters: serializeCollectionFilters,
            parsePage: parseCollectionPage,
            resetPageOnFilterChange: true
        });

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