import { useEffect, useState } from "react";
import styles from "./Page.module.css";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Не удалось загрузить данные");
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Ошибка загрузки. Проверьте подключение к интернету.");
        setLoading(false);
      });
  }, []);

  return (
    <section className={styles.page}>
      <h1>Список постов</h1>
      <p>Данные загружаются с сайта JSONPlaceholder через fetch.</p>
      {loading && <p>Загрузка...</p>}
      {error && <p>{error}</p>}
      <div className={styles.list}>
        {posts.map((post) => (
          <article className={styles.post} key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Posts;