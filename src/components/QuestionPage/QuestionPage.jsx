import { useEffect, useState } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router';
import { getQuestionById } from '../../api/apiQuestions';
import Skeleton from '../../components/Skeleton/Skeleton';
import styles from './styles.module.css';
import image101 from '../../images/image101.png'
import AnswerContent from '../AnswerContent/AnswerContent';

const QuestionPage = () => {
    const { id } = useParams();
    const location = useLocation();

    const [question, setQuestion] = useState(
        location.state?.question ?? null
    );
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [retryCount, setRetryCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        let isActual = true;

        const load = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await getQuestionById(id);
                if (isActual) setQuestion(data);
            } catch (err) {
                if (isActual) setError(err);
            } finally {
                if (isActual) setIsLoading(false);
            }
        };

        load();

        return () => {
            isActual = false;
        };
    }, [id, retryCount]);

    if (!question && isLoading) {
        return <Skeleton type="question" />;
    }

    if (error && !question) {
        return (
            <div className={styles.notFound}>
                <p>Не удалось загрузить вопрос.</p>

                <button
                    type="button"
                    onClick={() => setRetryCount(n => n + 1)}
                >
                    Повторить
                </button>

                <Link to="/questions">
                    ← Вернуться к списку
                </Link>
            </div>
        );
    }

    if (!question) return null;

    return (
        <div className={styles.page}>

            <button onClick={() => navigate(-1)} className={styles.backButton}>
                ← Назад к вопросам
            </button>

            <div className={styles.layout}>

                {/* ОСНОВНАЯ ЧАСТЬ */}
                <div className={styles.content}>

                    <div className={styles.questionCard}>

                        <img className={styles.questionImage} src={image101} alt='image'/>

                        <div className={styles.questionHeader}>
                            <p className={styles.questionTitle}>
                                {question.title}
                            </p>

                            {question.description && (
                                <AnswerContent
                                    html={question.description}
                                    className={styles.questionDescription}
                                />
                            )}
                        </div>

                    </div>

                    {/* КОРОТКИЙ ОТВЕТ */}
                    {question.shortAnswer && (
                        <div className={styles.answerCard}>
                            <p className={styles.sectionTitle}>Короткий ответ</p>
                            <AnswerContent html={question.shortAnswer} />
                        </div>
                    )}


                    {/* РАЗВЁРНУТЫЙ ОТВЕТ */}
                    {question.longAnswer && (
                        <section className={styles.answerCard}>
                            <p className={styles.sectionTitle}>Развёрнутый ответ</p>
                            <AnswerContent html={question.longAnswer} />
                        </section>
                    )}

                </div>

                {/* БОКОВАЯ ПАНЕЛЬ */}
                <aside className={styles.sidebar}>

                    <div className={styles.sidebarSection}>
                        <p className={styles.sidebarSectionTitle}>Уровень</p>
                        <div className={styles.levelStats}>
                            <p>
                                <span>Рейтинг:</span>
                                <span className={styles.statBadge}>
                                    {question.rate}
                                </span>
                            </p>

                            <p>
                                <span>Сложность:</span>
                                <span className={styles.statBadge}>
                                    {question.complexity}
                                </span>
                            </p>
                        </div>
                    </div>

                    <div className={styles.sidebarSection}>

                        <p className={styles.sidebarSectionTitle}>Навыки</p>

                        {Array.isArray(question.questionSkills) &&
                            question.questionSkills.length > 0 && (

                            <div className={styles.tagList}>

                                {question.questionSkills.map((k, index) => (
                                    <p
                                        key={index}
                                        className={styles.skillTag}
                                    >
                                        {k.title}
                                    </p>
                                ))}

                            </div>
                        )}

                    </div>

                    <div className={styles.sidebarSection}>

                        <p className={styles.sidebarSectionTitle}>Ключевые слова</p>

                        {Array.isArray(question.keywords) &&
                            question.keywords.length > 0 && (

                            <div className={styles.tagList}>

                                {question.keywords.map((k, index) => (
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

export { QuestionPage };
