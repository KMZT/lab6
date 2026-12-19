import styles from "./Page.module.css";

function About() {
  return (
    <section className={styles.page}>
      <h1>О проекте</h1>
      <p>Проект сделан для лабораторной работы № 6.</p>
      <p>В приложении используются React, отдельные компоненты и CSS-модули.</p>
      <p>Сайт также подходит для просмотра на телефоне.</p>
    </section>
  );
}

export default About;