
import { CollectionFilters } from "../../../types/collections";
import { toggleInArray } from "../../../helpers/toggleFilters";
import { useFetchList } from "../../../hooks/useFetchList";
import { getList } from "../../../api/apiFilters";

import FilterList from "../../common/FilterList/FilterList";
import Search from "../../common/Search/Search";

import styles from "./styles.module.css";

interface Specialization {
    id: number;
    title: string;
}

interface CollectionSidebarProps {
    filters: CollectionFilters;
    updateFilter: <K extends keyof CollectionFilters>(
        key: K,
        updater: (prev: CollectionFilters[K]) => CollectionFilters[K]
    ) => void;
}

const fetchSpecializations = () =>
    getList<Specialization>("specializations");

const CollectionSidebar = ({
    filters,
    updateFilter
}: CollectionSidebarProps) => {
    const {
        items: specializations,
        isLoading,
        error,
        retry
    } = useFetchList(fetchSpecializations);

    return (
        <aside className={styles.sidebar}>
            <Search
                keywords={filters.search}
                setKeywords={value =>
                    updateFilter("search", () => value)
                }
            />

            <FilterList<Specialization, number>
                title="Специализация"
                items={specializations}
                isLoading={isLoading}
                error={error}
                onRetry={retry}
                isSelected={spec =>
                    filters.specializations.includes(spec.id)
                }
                onToggle={id =>
                    updateFilter(
                        "specializations",
                        prev => toggleInArray(prev, id)
                    )
                }

                // title='Специализация'
                //                 items={specializations}
                //                 isLoading={specLoading}
                //                 isSelected={(spec) => filters.spec === spec.id}
                //                 onToggle={(id) => updateFilter('spec', prev => toggleSingle(prev, id))}
            />
        </aside>
    );
};

export default CollectionSidebar;
