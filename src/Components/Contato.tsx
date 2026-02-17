import React from "react";
import styles from './Contato.module.css'
import foto from '../img/contato.jpg'
import Head from "./Head";

const Contato = () => {
  return (
    <section className={styles.contato + ' animeLeft'}>
      <Head title="Ranek | Contato" description="Entre em Contato" />
      <img src={foto} alt="Máquina de Escrever" />
      <div>
        <h1>Entre em Contato.</h1>
        <ul className={styles.dados}>
          <li>dev.renanpaulino@gmail.com</li>
          <li>99999-9999</li>
          <li>Aveninda Brasil, 120</li>
        </ul>
      </div>
    </section>
  );
};

export default Contato;
