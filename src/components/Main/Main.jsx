import { useSearchParams } from 'react-router';
import QuestionList from '../QuestionList/QuestionList';
import Sidebar from '../Sidebar/Sidebar';
import styles from './styles.module.css';
import { parseFilters, parsePage, serializeFilters } from '../../helpers/urlFilters';
import { useCallback, useMemo } from 'react';

const Main = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const filters = useMemo(() => parseFilters(searchParams), [searchParams]);
    const page = useMemo(() => parsePage(searchParams), [searchParams]);

    const updateFilter = useCallback((key, updater) => {
        setSearchParams(prev => {
            const prevFilters = parseFilters(prev);
            const prevValue = prevFilters[key];

            const nextValue =
                typeof updater === 'function' ? updater(prevValue) : updater;

            return serializeFilters({ ...prevFilters, [key]: nextValue });
        }, { replace: true });
    }, [setSearchParams]);

    const setPage = useCallback((nextPage) => {
        setSearchParams(prev => {
            const nextParams = serializeFilters(parseFilters(prev));

            if (nextPage > 1) {
                nextParams.page = String(nextPage);
            }

            return nextParams;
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