import { Question } from '../../types/components';
import AnswerContent from '../../common/AnswerContent/AnswerContent';
import styles from './styles.module.css';
import { Link } from 'react-router';

interface SpoilerProps {
    isOpen: boolean;
    question: Question
}
const Spoiler = ({ isOpen, question }: SpoilerProps) => {

    return (
        <div className={`${styles.spoilerBody} ${isOpen ? styles.spoilerOpen  : ''}`}>
            <div className={styles.details}>
                <p>
                    <span>Рейтинг:</span>
                    <span className={styles.number}>
                        {question.rate}
                    </span>
                </p>

                <p>
                    <span>Сложность:</span>
                    <span className={styles.number}>
                        {question.complexity}
                    </span>
                </p>
            </div>

            <AnswerContent
                html={question.shortAnswer}
                className={styles.answerText}
            />

            <Link
                to={`/questions/${question.id}`}
                state={{question}}
                className={styles.detailsLink}
                onClick={(e) => e.stopPropagation()}
            >
                Подробнее →
            </Link>
    </div>
    );
};

export default Spoiler;
