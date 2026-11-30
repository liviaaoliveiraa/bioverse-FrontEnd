import styles from './loading.module.css';

export default function Loading() {
    return (
        <div
            className={styles.loading}
            data-page-loading="true"
            role="status"
            aria-live="polite"
            aria-busy="true"
        >
            <span className={styles.spinner} aria-hidden="true" />
            <span>Carregando...</span>
        </div>
    );
}
