import { sanitizeHtml } from'../../../helpers/sanitize';
import styles from './styles.module.css';

interface AnswerProps {
    html?: string | null;
    className?: string;
}

const AnswerContent = ({ html, className = '' }: AnswerProps) => {
    if (!html) return null;

    return (
        <div
            className={`${styles.answerContent} ${className}`.trim()}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
        />
    );
};

export default AnswerContent;