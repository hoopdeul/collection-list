
import Skeleton from '../Skeleton/Skeleton';
import styles from './styles.module.css';
import { useState } from 'react';

const VISIBLE_LIMIT = 5;

interface FilterListProps<T, V = unknown> {
    title: string;
    items: T[];
    isLoading?: boolean;
    error?: unknown;
    onRetry?: () => void;
    getLabel?: (item: T) => string;
    getValue?: (item: T) => V;
    isSelected: (item: T) => boolean;
    onToggle: (value: V) => void;
    emptyText?: string;
}

const FilterList = <T, V = unknown>({
    title,
    items,
    isLoading = false,
    error = null,
    onRetry,
    getLabel = (item: T) => {
        const obj = item as Record<string, unknown>;
        return (obj.title as string) ?? (obj.label as string) ?? String(item);
    },
    getValue = (item: T) => {
        const obj = item as Record<string, unknown>;
        return (obj.id ?? item) as V;
    },
    isSelected,
    onToggle,
    emptyText = 'Нет данных'
}: FilterListProps<T, V>) => {
    const [showAll, setShowAll] = useState(false);

    const visibleItems = showAll
        ? items
        : items.slice(0, VISIBLE_LIMIT);

    return (
        <div>
            <p className={styles.title}>{title}</p>

            {isLoading ? (
                <div className={styles.complexity}>
                    {Array.from({ length: VISIBLE_LIMIT }).map((_, index) => (
                        <Skeleton key={index} type="filter" />
                    ))}
                </div>
            ) : error ? (
                <div>
                    <p className={styles.title}>
                        Не удалось загрузить данные.
                    </p>

                    {onRetry && (
                        <button
                            type="button"
                            onClick={onRetry}
                        >
                            Повторить загрузку
                        </button>
                    )}
                </div>
            ) : items.length === 0 ? (
                <p className={styles.title}>{emptyText}</p>
            ) : (
                <>
                    <div
                        className={`${styles.complexity} ${showAll ? styles.expanded : ''}`}
                    >
                        {visibleItems.map((item, index) => {
                            const value = getValue(item);
                            const obj = item as Record<string, unknown>;
                            const key =
                                typeof obj.id === 'string' ||
                                typeof obj.id === 'number'
                                    ? obj.id
                                    : typeof obj.label === 'string'
                                      ? obj.label
                                      : index;

                            return (
                                <button
                                    key={String(key)}
                                    type='button'
                                    onClick={() => onToggle(value)}
                                    className={`${styles.button} ${
                                        isSelected(item) ? styles.active : ''
                                    }`}
                                >
                                    {getLabel(item)}
                                </button>
                            );
                        })}
                    </div>

                    {items.length > VISIBLE_LIMIT && (
                        <button
                            type='button'
                            className={styles.showMore}
                            onClick={() => setShowAll(prev => !prev)}
                        >
                            {showAll ? 'Скрыть' : 'Посмотреть все'}
                        </button>
                    )}
                </>
            )}
        </div>
    );
};

export default FilterList;
