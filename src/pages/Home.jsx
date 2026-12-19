import styles from "./Page.module.css";

function Home() {
  return (
    <section className={styles.page}>
      <h1>Главная страница</h1>
      <p>Это простой учебный сайт, созданный с помощью React.</p>
      <p>На сайте есть несколько страниц. На одной из них данные загружаются с помощью API.</p>
    </section>
  );
}

export default Home;