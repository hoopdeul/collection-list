
import CollectionCard from "../CollectionCard/CollectionCard";
import Pagination from "../../common/Pagination/Pagination";
import Skeleton from "../../common/Skeleton/Skeleton";
import { CollectionFilters } from "../../../types/collections";
import {
    useCollections,
    COLLECTIONS_PAGE_SIZE
} from "../../../hooks/useCollections";
import styles from "./styles.module.css";

interface CollectionListProps {
    filters: CollectionFilters;
    page: number;
    setPage: (page: number) => void;
}

const CollectionList = ({
    filters,
    page,
    setPage
}: CollectionListProps) => {
    const {
        collections,
        isLoading,
        error,
        totalPages,
        goToNextPage,
        goToPrevPage,
        goToPage
    } = useCollections(filters, page, setPage);

    return (
        <section className={styles.container}>
            <h1 className={styles.title}>
                Коллекции
            </h1>

            {isLoading ? (
                <div className={styles.list}>
                    {Array.from({
                        length: COLLECTIONS_PAGE_SIZE
                    }).map((_, index) => (
                        <Skeleton
                            key={index}
                            type="question"
                        />
                    ))}
                </div>
            ) : error ? (
                <p>
                    Не удалось загрузить коллекции.
                    Проверьте подключение и попробуйте ещё раз.
                </p>
            ) : collections.length === 0 ? (
                <p>Коллекции не найдены.</p>
            ) : (
                <>
                    <div className={styles.list}>
                        {collections.map(collection => (
                            <CollectionCard
                                key={collection.id}
                                collection={collection}
                            />
                        ))}
                    </div>

                    <Pagination
                        totalPages={totalPages}
                        currentPage={page}
                        handleNextPage={goToNextPage}
                        handlePrevPage={goToPrevPage}
                        handlePageClick={goToPage}
                    />
                </>
            )}
        </section>
    );
};

export default CollectionList;
