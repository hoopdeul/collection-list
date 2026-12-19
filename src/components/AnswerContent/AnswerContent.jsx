import { sanitizeHtml } from'../../helpers/sanitize';
import styles from './styles.module.css';

const AnswerContent = ({ html, className = '' }) => {
    if (!html) return null;

    return (
        <div
            className={`${styles.answerContent} ${className}`.trim()}
            dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
        />
    );
};

export default AnswerContent;