'use client';

import { Trash2 } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';
import styles from './admin.module.css';

export default function ConfirmarExclusao({
    open,
    title,
    description,
    pending,
    onCancel,
    onConfirm,
}) {
    const dialogRef = useRef(null);
    const titleId = useId();
    const descriptionId = useId();

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (open && !dialog.open) {
            dialog.showModal();
        } else if (!open && dialog.open) {
            dialog.close();
        }
    }, [open]);

    function handleCancel(event) {
        event.preventDefault();
        if (!pending) onCancel();
    }

    return (
        <dialog
            ref={dialogRef}
            className={styles.confirmDialog}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            aria-busy={pending}
            onCancel={handleCancel}
        >
            <h2 id={titleId}>{title}</h2>
            <p id={descriptionId}>{description}</p>
            <div className={styles.confirmActions}>
                <button
                    className={styles.secondaryButton}
                    type="button"
                    disabled={pending}
                    onClick={onCancel}
                >
                    Cancelar
                </button>
                <button
                    className={styles.dangerButton}
                    type="button"
                    disabled={pending}
                    onClick={onConfirm}
                >
                    <Trash2 size={16} aria-hidden="true" />
                    {pending ? 'Excluindo...' : 'Excluir'}
                </button>
            </div>
        </dialog>
    );
}
