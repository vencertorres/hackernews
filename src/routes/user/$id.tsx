import { createFileRoute } from "@tanstack/react-router";
import { getUser } from "../../api/hn";
import { timeAgo } from "../../utils/time";
import styles from "./-User.module.css";

export const Route = createFileRoute("/user/$id")({
  component: UserPage,
  loader: ({ params }) => getUser(params.id),
});

function UserPage() {
  const user = Route.useLoaderData();

  return (
    <main>
      <title>{`Profile: ${user.id} | Hacker News`}</title>
      <h1>{user.id}</h1>
      <p>created: {timeAgo(user.created)}</p>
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
