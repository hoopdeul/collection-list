import styles from './styles.module.css';

interface SkeletonProps {
    type: "title" | "question" | "filter" | "pagination";
}

const Skeleton = ({type}: SkeletonProps) => {
    
    return (
        <div className={`${styles[type]}`}>

            {type === 'question' && (
                <>
                    <span className={styles.questionText}></span>
                    <span className={styles.questionButton}></span>
                </>
            )}

        </div>
    )
}

export default Skeleton;