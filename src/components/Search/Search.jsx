import { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { useDebounce } from '../../helpers/useDebounce';
 
const Search = ({keywords, setKeywords}) => {
    const [localValue, setLocalValue] = useState(keywords);
    const [prevKeywords, setPrevKeywords] = useState(keywords);
    if (keywords !== prevKeywords) {
        setPrevKeywords(keywords);
        setLocalValue(keywords);
    }

    const debouncedValue = useDebounce(localValue, 1000);
    useEffect(() => {
        if (debouncedValue !== keywords) {
            setKeywords(debouncedValue);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [debouncedValue]);
    return (
        <div>
            <input
                type='text'
                value={localValue}
                className={styles.input}
                onChange={(e) => setLocalValue(e.target.value)}
                placeholder='Введите запрос'
            />
        </div>
    )
}

export default Search;