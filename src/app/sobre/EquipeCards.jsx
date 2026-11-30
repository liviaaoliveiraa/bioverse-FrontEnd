'use client';

import { useState } from 'react';
import styles from './sobre.module.css';

function CardMembro({ membro }) {
    const [erroFoto, setErroFoto] = useState(false);

    const iniciais = membro.nome
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((parte) => parte[0])
        .join('');

    return (
        <article className={styles.cardMembro}>
            <div className={styles.fotoArea}>
                {membro.foto && !erroFoto ? (
                    <img
                        src={membro.foto}
                        alt={`Foto de ${membro.nome}`}
                        className={styles.foto}
                        onError={() => setErroFoto(true)}
                    />
                ) : (
                    <div className={styles.fotoFallback}>
                        {iniciais}
                    </div>
                )}
            </div>

            <div className={styles.infoMembro}>
                <h3>{membro.nome}</h3>
                <span className={styles.funcao}>{membro.funcao}</span>
                <p>{membro.bio}</p>
            </div>
        </article>
    );
}

export default function EquipeCards({ equipe }) {
    return (
        <div className={styles.gradeEquipe}>
            {equipe.map((membro) => (
                <CardMembro
                    key={membro.id || membro.nome}
                    membro={membro}
                />
            ))}
        </div>
    );
}