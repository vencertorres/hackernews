import { Link } from "@tanstack/react-router";
import styles from "./Navigation.module.css";

const paths = ["Top", "New", "Ask", "Show", "Jobs"];

export default function Navigation() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        {paths.map((path) => (
          <li key={path} className={styles.listItem}>
            <Link
              to="/$stories/$page"
              params={{ stories: path.toLowerCase(), page: "1" }}
              className={styles.link}
            >
              {path}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
