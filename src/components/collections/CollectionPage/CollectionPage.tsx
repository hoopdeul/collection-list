import { useEffect, useState } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router';
import Skeleton from '../../common/Skeleton/Skeleton';
import styles from './styles.module.css';
import { Collection } from '../../../types/collections';
import { getCollectionById } from '../../../api/apiCollections';
import QuestionList from '../../questions/QuestionList/QuestionList';
import { emptyFilters } from '../../../helpers/urlFilters';

interface LocationState {
    collection?: Collection;
}

const CollectionPage = () => {
    const { id } = useParams<{id: string}>();
    const location = useLocation();
    const state = location.state as LocationState | null;
    
    const initialCollection = state?.collection ?? null;

    const [collection, setCollection] = useState<Collection | null>(initialCollection);
    const [isLoading, setIsLoading] = useState(!initialCollection);
    const [error, setError] = useState<unknown>(null);
    const [page, setPage] = useState(1);
    const navigate = useNavigate();

    const collectionId = Number(id);

    useEffect(() => {
        if (initialCollection) return;

        const controller = new AbortController();

        const load = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await getCollectionById(
                    collectionId,
                    controller.signal
                );

                if (!controller.signal.aborted) {
                    setCollection(data);
                }
            } catch (err) {
                if (controller.signal.aborted) return;
                setError(err);
            } finally {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            }
        };

        void load();

        return () => controller.abort();
    }, [collectionId, initialCollection]);

    if (!collection && isLoading) {
        return <Skeleton type="question" />;
    }

    if (error && !collection) {
        return (
            <div className={styles.errorState}>
                <p>Не удалось загрузить коллекцию.</p>

                <Link to="/collections">
                    ← Вернуться к коллекциям
                </Link>
            </div>
        );
    }

    if (!collection) return null;

    return (
        <div className={styles.page}>

            <button onClick={() => void navigate(-1)} className={styles.backButton}>
                ← Назад к коллекциям
            </button>

            <div className={styles.layout}>

                <div className={styles.mainContent}>

                    <div className={styles.collectionCard}>

                        <div className={styles.imageWrapper}>
                            {collection.imageSrc ? (
                                <img
                                    src={collection.imageSrc}
                                    alt={collection.title}
                                    className={styles.collectionImage}
                                    loading="lazy"
                                />
                            ) : (
                                <div className={styles.imagePlaceholder}>
                                    {collection.title.charAt(0).toUpperCase()}
                                </div>
                            )}
                        </div>

                        <div className={styles.collectionHeader}>

                            <p className={styles.collectionTitle}>
                                {collection.title}
                            </p>

                            <p className={styles.collectionDescription}>
                                {collection.description}
                            </p>
                        </div>

                    </div>
                        {collection.isFree ? (
                            <QuestionList
                                filters={emptyFilters}
                                collectionId={Number(id)}
                                page={page}
                                setPage={setPage}
                            />
                        ) : (
                            <p className={styles.questionsAccessMessage}>
                                Список вопросов доступен только участникам.
                            </p>
                        )}
                    

                </div>

                <aside className={styles.sidebar}>

                    <div className={styles.sidebarSection}>

                        <p className={styles.sidebarSectionTitle}>Специализация</p>

                        {Array.isArray(collection.specializations) &&
                            collection.specializations.length > 0 && (

                            <div className={styles.tagList}>

                                {collection.specializations.map((k, index) => (
                                    <p
                                        key={index}
                                        className={styles.specializationTag}
                                    >
                                        {k.title}
                                    </p>
                                ))}

                            </div>
                        )}

                    </div>

                    <div className={styles.sidebarSection}>
                        <p className={styles.sidebarSectionTitle}>Доступ</p>
                        <div className={styles.infoList}>
                            <span className={styles.specializationTag}>
                                {collection.isFree ? "Для всех" : "Для участников"}
                            </span>
                        </div>
                    </div>

                    <div className={styles.sidebarSection}>
                        <p className={styles.sidebarSectionTitle}>Компания</p>
                        <div className={styles.infoList}>
                            <span className={styles.specializationTag}>
                                {collection.company?.title}
                            </span>
                        </div>
                    </div>
                    

                    <div className={styles.sidebarSection}>
                        <p className={styles.sidebarSectionTitle}>Количество вопросов</p>
                        <div className={styles.infoList}>
                            <span className={styles.specializationTag}>
                                {collection.questionsCount}
                            </span>
                        </div>
                    </div>



                    <div className={styles.sidebarSection}>

                        <p className={styles.sidebarSectionTitle}>Ключевые слова</p>

                        {Array.isArray(collection.keywords) &&
                            collection.keywords.length > 0 && (

                            <div className={styles.tagList}>

                                {collection.keywords.map((k, index) => (
                                    <p
                                        key={index}
                                        className={styles.keywordTag}
                                    >
                                        #{k}
                                    </p>
                                ))}

                            </div>
                        )}

                    </div>

                </aside>

            </div>

        </div>
    );
};

export { CollectionPage };