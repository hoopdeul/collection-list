import Search from '../../common/Search/Search';
import styles from './styles.module.css';
import { COMPLEXITY_RANGES, RATE_VALUES } from '../../../constants/filters';
import { getList } from '../../../api/apiFilters';
import { useFetchList } from '../../../hooks/useFetchList';
import FilterList from '../../common/FilterList/FilterList';
import {toggleInArray, toggleRange, toggleSingle} from '../../../helpers/toggleFilters'
import { Filters } from '../../../types/components';

interface Specialization {
    id: number;
    title: string;
}

interface Skill {
    id: number;
    title: string;
}

interface ComplexityRange {
    label: string;
    values: number[];
}

type FilterKey = keyof Filters;

type FilterUpdater<K extends FilterKey> = (prev: Filters[K]) => Filters[K];

type UpdateFilter = <K extends FilterKey>(
    key: K,
    updater: FilterUpdater<K>
) => void;

interface SidebarProps {
    filters: Filters;
    updateFilter: UpdateFilter;
}

const fetchSpecializations = () => getList<Specialization>('specializations');
const fetchSkills = () => getList<Skill>('skills');

const QuestionSidebar = ({filters, updateFilter}: SidebarProps) => {

    const {items: specializations, isLoading: specLoading} = useFetchList(fetchSpecializations);
    const {items: skills, isLoading: skillsLoading} = useFetchList(fetchSkills);

    return (
        <div className={styles.sidebar}>
            <Search 
                keywords={filters.keywords}
                setKeywords={value => updateFilter('keywords', () => value)}
            />

            <FilterList<Specialization, number>
                title='Специализация'
                items={specializations}
                isLoading={specLoading}
                isSelected={(spec) => filters.spec === spec.id}
                onToggle={(id) => updateFilter('spec', prev => toggleSingle(prev, id))}
            />

            <FilterList<Skill, number>
                title='Навыки'
                items={skills}
                isLoading={skillsLoading}
                isSelected={(skill) => filters.skills.includes(skill.id)}
                onToggle={(id) => updateFilter('skills', prev => toggleInArray(prev, id))}
            />

            <FilterList<ComplexityRange, number[]>
                title='Сложность'
                items={COMPLEXITY_RANGES}
                getLabel={range => range.label}
                getValue={range => range.values}
                isSelected={(range) => range.values.every(v => filters.complexity.includes(v))}
                onToggle={(values) => updateFilter('complexity', prev => toggleRange(prev, values))}
            />

            <FilterList<number, number>
                title='Рейтинг'
                items={RATE_VALUES}
                // getLabel={String}
                // getValue={v => v}
                isSelected={(v) => filters.rate.includes(v)}
                onToggle={(v) => updateFilter('rate', prev => toggleInArray(prev, v))}
            />

        </div>
    )
}

export default QuestionSidebar;