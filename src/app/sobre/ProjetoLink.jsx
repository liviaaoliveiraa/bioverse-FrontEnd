'use client';

import styles from './sobre.module.css';

export default function ProjetoLink() {
    function rolarParaProjeto(evento) {
        if (
            evento.button !== 0
            || evento.metaKey
            || evento.ctrlKey
            || evento.shiftKey
            || evento.altKey
        ) {
            return;
        }

        const projeto = document.getElementById('projeto');
        if (!projeto) return;

        evento.preventDefault();
        window.history.pushState(null, '', '#projeto');

        const inicio = window.scrollY;
        const destino = projeto.getBoundingClientRect().top + inicio;
        const duracao = 1000;
        let tempoInicial;

        function animarRolagem(tempoAtual) {
            if (tempoInicial === undefined) tempoInicial = tempoAtual;

            const progresso = Math.min((tempoAtual - tempoInicial) / duracao, 1);
            const suavizado = progresso < 0.5
                ? 4 * progresso ** 3
                : 1 - ((-2 * progresso + 2) ** 3) / 2;

            window.scrollTo(0, inicio + (destino - inicio) * suavizado);

            if (progresso < 1) {
                window.requestAnimationFrame(animarRolagem);
            }
        }

        window.requestAnimationFrame(animarRolagem);
    }

    return (
        <a href="#projeto" className={styles.botao} onClick={rolarParaProjeto}>
            Conheça nosso projeto
        </a>
    );
}
