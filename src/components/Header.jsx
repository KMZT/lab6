import { Link } from "react-router-dom";
import styles from "./Header.module.css";

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.logo}>Мой проект</div>
        <nav className={styles.nav}>
          <Link to="/">Главная</Link>
          <Link to="/posts">Посты</Link>
          <Link to="/about">О проекте</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;