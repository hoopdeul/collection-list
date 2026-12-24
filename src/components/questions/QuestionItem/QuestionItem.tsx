import styles from './styles.module.css';
import chevrone from '../../../images/chevrone.png'
import { useState } from 'react';
import Spoiler from '../../common/Spoiler/Spoiler';
import { Question } from '../../../types/components';

interface QuestionItemProps {
    question: Question
}
const QuestionItem = ({question}: QuestionItemProps) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
            <li 
            className={styles.questionItem}>

                <div className={styles.questionContent}
                    onClick={() => setIsOpen(prev => !prev)}
                >
                    <p className={styles.questionTitle}>
                        {question.title}</p>

                    <button
                        type='button'
                        className={styles.chevroneBtn}>
                        <img 
                        className={`${styles.chevrone} ${isOpen ? styles.rotated : ""}`}
                        src={chevrone} alt='open-button' />
                    </button>
                </div>
                
                <Spoiler isOpen={isOpen}
                question={question}
                />
        
            </li>
    )
}

export default QuestionItem;