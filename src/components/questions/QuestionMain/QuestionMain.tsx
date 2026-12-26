import QuestionList from "../QuestionList/QuestionList";
import Sidebar from "../QuestionSidebar/QuestionSidebar";
import styles from "./styles.module.css";
import {
    parseFilters,
    parsePage,
    serializeFilters
} from "../../../helpers/urlFilters";
import { useUrlFilters } from "../../../hooks/useUrlFilters";
import { Filters } from "../../../types/components";

const QuestionMain = () => {
    const { filters, page, updateFilter, setPage } = useUrlFilters<Filters>({
        parseFilters,
        serializeFilters,
        parsePage,
        resetPageOnFilterChange: true
    });

    return (
        <div className={styles.main}>
            <QuestionList
                filters={filters}
                page={page}
                setPage={setPage}
            />

            <Sidebar
                filters={filters}
                updateFilter={updateFilter}
            />
        </div>
    );
};

export default QuestionMain;