import { Link } from "@tanstack/react-router";
import { STORY_LISTS } from "../api/types";
import styles from "./Navigation.module.css";

export default function Navigation() {
  return (
    <nav className={styles.nav}>
      <ul className={styles.list}>
        {Object.keys(STORY_LISTS).map((path) => (
          <li key={path} className={styles.listItem}>
            <Link
              to="/$stories/$page"
              params={{ stories: path, page: "1" }}
              className={styles.link}
            >
              {path.charAt(0).toUpperCase() + path.slice(1)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
