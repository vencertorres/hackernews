import { createFileRoute } from "@tanstack/react-router";
import styles from "./-User.module.css";

interface User {
  id: string;
  karma: number;
  created_time: number;
  created: string;
  about: string;
}

export const Route = createFileRoute("/user/$id")({
  component: User,
  loader: async ({ location }): Promise<User> => {
    const res = await fetch(`https://api.hnpwa.com/v0${location.pathname}.json`);
    return await res.json();
  },
});

function User() {
  const user = Route.useLoaderData();

  return (
    <main>
      <title>{`Profile: ${user.id} | Hacker News`}</title>
      <h1>{user.id}</h1>
      <p>created: {user.created_time}</p>
      <p>karma: {user.karma}</p>
      {user.about && (
        <div dangerouslySetInnerHTML={{ __html: user.about }} className={styles.about} />
      )}
      <a href={`https://news.ycombinator.com/submitted?id=${user.id}`}>submissions</a> |{" "}
      <a href={`https://news.ycombinator.com/threads?id=${user.id}`}>comments</a> |{" "}
      <a href={`https://news.ycombinator.com/favorites?id=${user.id}`}>favorites</a>
    </main>
  );
}
