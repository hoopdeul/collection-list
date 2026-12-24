import { useEffect, useState } from 'react';
import { useParams, useLocation, Link, useNavigate } from 'react-router';
import { getQuestionById } from '../../../api/apiQuestions';
import Skeleton from '../../common/Skeleton/Skeleton';
import styles from './styles.module.css';
import image101 from '../../../images/image101.png'
import AnswerContent from '../../common/AnswerContent/AnswerContent';
import { Question } from '../../../types/components';

interface LocationState {
    question?: Question;
}

const QuestionPage = () => {
    const { id } = useParams<{id: string}>();
    const location = useLocation();
    const state = location.state as LocationState | null;
    
    const initialQuestion = state?.question ?? null;

    const [question, setQuestion] = useState<Question | null>(initialQuestion);
    const [isLoading, setIsLoading] = useState(!initialQuestion);
    const [error, setError] = useState<unknown>(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (initialQuestion) return;
        const controller = new AbortController();
        let isActual = true;

        const load = async () => {
            setIsLoading(true);
            setError(null);

            try {
                const data = await getQuestionById(Number(id), controller.signal);
                if (isActual) setQuestion(data);
            } catch (err) {
                if (err instanceof Error && err.name === "CanceledError") {
                    return;
                }
                if (isActual) setError(err);
            } finally {
                if (isActual) setIsLoading(false);
            }
        };

        void load();

        return () => {
            isActual = false;
            controller.abort();
        };
    }, [id, initialQuestion]);

    if (!question && isLoading) {
        return <Skeleton type="question" />;
    }

    if (error && !question) {
        return (
            <div className={styles.notFound}>
                <p>Не удалось загрузить вопрос.</p>

                <Link to="/questions">
                    ← Вернуться к списку
                </Link>
            </div>
        );
    }

    if (!question) return null;

    return (
        <div className={styles.page}>

            <button onClick={() => void navigate(-1)} className={styles.backButton}>
                ← Назад к вопросам
            </button>

            <div className={styles.layout}>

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

                    {question.shortAnswer && (
                        <div className={styles.answerCard}>
                            <p className={styles.sectionTitle}>Короткий ответ</p>
                            <AnswerContent html={question.shortAnswer} />
                        </div>
                    )}


                    {question.longAnswer && (
                        <section className={styles.answerCard}>
                            <p className={styles.sectionTitle}>Развёрнутый ответ</p>
                            <AnswerContent html={question.longAnswer} />
                        </section>
                    )}

                </div>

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
