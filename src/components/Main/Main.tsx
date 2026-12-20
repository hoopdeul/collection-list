import { useSearchParams } from 'react-router';
import QuestionList from '../QuestionList/QuestionList';
import Sidebar from '../Sidebar/Sidebar';
import styles from './styles.module.css';
import { parseFilters, parsePage, serializeFilters } from '../../helpers/urlFilters';
import { useCallback, useMemo } from 'react';
import { Filters } from '../../types/components';

type FilterKey = keyof Filters;

type FilterUpdater<K extends FilterKey> = (prev: Filters[K]) => Filters[K];

const Main = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
    const page = useMemo(() => parsePage(searchParams), [searchParams]);

    const updateFilter = useCallback(<K extends FilterKey>(key: K, updater: FilterUpdater<K>) => {
        setSearchParams(prev => {
            const prevFilters = parseFilters(prev);
            const prevValue = prevFilters[key];

            const nextValue =
                typeof updater === 'function' ? updater(prevValue) : updater;

            const next = serializeFilters({ ...prevFilters, [key]: nextValue });
            delete next.page;

            return next;
        }, { replace: true });
    }, [setSearchParams]);

    const setPage = useCallback((nextPage: number) => {
        setSearchParams(prev => {
            const next = new URLSearchParams(prev);

            if (nextPage > 1) {
                next.set('page', String(nextPage));
            } else {
                next.delete('page');
            }

            return next;
        }, { replace: true });
    }, [setSearchParams]);
    
    return (
        <div className={styles.main}>
            <QuestionList filters={filters}
            page={page}
            setPage={setPage}/>

            <Sidebar filters={filters}
            updateFilter={updateFilter}/>
        </div>
    )
}

export default Main;