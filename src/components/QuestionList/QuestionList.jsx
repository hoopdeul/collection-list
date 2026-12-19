
import styles from './styles.module.css';
import QuestionItem from '../QuestionItem/QuestionItem';
import Pagination from '../Pagination/Pagination';
import Skeleton from '../Skeleton/Skeleton';
import { useQuestions, PAGE_SIZE } from '../../helpers/useQuestions';

const QuestionList = ({ filters, page, setPage }) => {

    const {
        questions,
        isLoading,
        error,
        retry,
        totalPages,
        goToNextPage,
        goToPrevPage,
        goToPage
    } = useQuestions(filters, filters.keywords, page, setPage);

    return (
        <section className={styles.questionContainer}>
            <h1 className={styles.title}>
                {isLoading ? (
                    <Skeleton type='title' />
                ) : (
                    'Вопросы React, JavaScript'
                )}
            </h1>

            {isLoading ? (
                <ul className={styles.questionList}>
                    {Array.from({ length: PAGE_SIZE }).map((_, index) => (
                        <li key={index}>
                            <Skeleton type="question" />
                        </li>
                    ))}
                </ul>
            ) : error ? (
                <div>
                    <p>Не удалось загрузить вопросы. Проверьте подключение к интернету и попробуйте ещё раз.</p>

                    <button type="button" onClick={retry}>
                        Повторить загрузку
                    </button>
                </div>
            ) : questions.length === 0 ? (
                <p>Вопросы не найдены.</p>
            ) : (
                <ul className={styles.questionList}>
                    {questions.map(question => (
                        <QuestionItem
                            key={question.id}
                            question={question}
                        />
                    ))}
                </ul>
            )}

            {isLoading ? (
                <Skeleton type='pagination' />
            ) : !error && questions.length > 0 ? (
                <Pagination
                    totalPages={totalPages}
                    currentPage={page}
                    handleNextPage={goToNextPage}
                    handlePrevPage={goToPrevPage}
                    handlePageClick={goToPage}
                />
            ) : null}
        </section>
    );
};

export default QuestionList;
