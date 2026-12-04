import Image from 'next/image';
import CenarioSapo from '../../components/CenarioSapo/CenarioSapo';
import { chamarApi } from '../lib/api.js';
import DicasCards from './DicasCards';
import styles from './dicas.module.css';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Dicas de estudo',
};

async function buscarDicas() {
  const dados = await chamarApi('/dicas', { cache: 'no-store' });

  if (!Array.isArray(dados)) {
    throw new Error('A API retornou a lista de dicas em um formato inválido.');
  }

  const dicaInvalida = dados.some((dica) => (
    !dica
    || !Number.isFinite(dica.id)
    || typeof dica.titulo !== 'string'
    || typeof dica.descricao !== 'string'
    || typeof dica.conteudo !== 'string'
    || typeof dica.categoria !== 'string'
    || typeof dica.img !== 'string'
    || !dica.img.startsWith('https://')
    || typeof dica.destaque !== 'boolean'
    || !(dica.urlFonte === null || (
      typeof dica.urlFonte === 'string'
      && dica.urlFonte.startsWith('https://')
    ))
  ));

  if (dicaInvalida) {
    throw new Error('A API retornou uma dica com dados inválidos.');
  }

  return dados;
}

export default async function DicasPage() {
  let dicas = [];
  let erroDicas = false;

  try {
    dicas = await buscarDicas();
  } catch (erro) {
    console.error('Não foi possível carregar as dicas do BioVerse:', erro);
    erroDicas = true;
  }

  return (
    <main className={styles.pagina}>
      <div className={styles.fundoCenario}>
        <CenarioSapo preserveAspectRatio="none" />
      </div>
      <div className={styles.conteudo}>
        <h1 className={styles.titulo}>
          <span className={styles.logoDicasFrame}>
            <Image
              src="/dicas.png"
              alt="Dicas"
              width={764}
              height={327}
              priority
              className={styles.logoDicas}
            />
            <span className={styles.sparklesDicas} aria-hidden="true">
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasUm}`}>✦</span>
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasDois}`}>✧</span>
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasTres}`}>✦</span>
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasQuatro}`}>✧</span>
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasCinco}`}>✦</span>
              <span className={`${styles.sparkleDicas} ${styles.sparkleDicasSeis}`}>✧</span>
            </span>
          </span>
        </h1>
        <DicasCards dicas={dicas} erroDicas={erroDicas} />
      </div>
    </main>
  );
}