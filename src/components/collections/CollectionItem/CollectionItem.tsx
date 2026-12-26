
import { Link } from "react-router";
import { Collection } from "../../../types/collections";
import styles from "./styles.module.css";

interface CollectionCardProps {
    collection: Collection;
}

const CollectionItem = ({ collection }: CollectionCardProps) => {
    const {
        id,
        title,
        imageSrc,
        specializations,
        questionsCount,
        isFree,
        keywords
    } = collection;

    return (
        <Link to={`/collections/${id}`} state={{collection}}>
        <article className={styles.card}>
            <div className={styles.imageWrapper}>
                {imageSrc ? (
                    <img
                        src={imageSrc}
                        alt={title}
                        className={styles.image}
                        loading="lazy"
                    />
                ) : (
                    <div className={styles.imagePlaceholder}>
                        {title.charAt(0).toUpperCase()}
                    </div>
                )}
            </div>

            <div className={styles.content}>

                {keywords.length > 0 && (
                    <div className={styles.tags}>
                        {keywords.map(keyword => (
                            <span
                                key={keyword}
                                className={styles.keyword}
                            >
                                {keyword}
                            </span>
                        ))}
                    </div>
                )}

                    <p className={styles.description}>
                        {title}
                    </p>

                    <div className={styles.aa}>
                            <span className={styles.access}>
                                {isFree ? "Для всех" : "Для участников"}
                            </span>
                            <span>
                                {questionsCount} вопросов
                            </span>
                    </div>

                {specializations.length > 0 && (
                    <div className={styles.tags}>
                        {specializations.map(spec => (
                            <span
                                key={spec.id}
                                className={styles.spec}
                            >
                                {spec.title}
                            </span>
                        ))}
                    </div>
                )}

            </div>
        </article>
        </Link>
    );
};

export default CollectionItem;
