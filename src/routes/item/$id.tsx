import { createFileRoute, Link } from "@tanstack/react-router";
import Comment from "./-Comment";
import styles from "./-Item.module.css";

interface Item {
  id: number;
  title: string;
  points: number;
  user: string;
  time: number;
  time_ago: string;
  type: string;
  content: string;
  url: string;
  domain?: string;
  comments_count: number;
  comments: Comment[];
}

export const Route = createFileRoute("/item/$id")({
  component: Item,
  loader: async ({ location }): Promise<Item> => {
    const res = await fetch(`https://api.hnpwa.com/v0${location.pathname}.json`);
    return await res.json();
  },
});

function Item() {
  const item = Route.useLoaderData();

  return (
    <article>
      <title>{`${item.title} | Hacker News`}</title>

      <div className={styles.item}>
        <header>
          <h1 className={styles.heading}>
            {item.domain ? (
              <a href={item.url} className="">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h1>
          {item.domain && <span className={styles.domain}>{item.domain}</span>}
          {item.type === "job" ? (
            <p className={styles.meta}>{item.time_ago}</p>
          ) : (
            <p className={styles.meta}>
              {item.points} {item.points === 1 ? "point " : "points "}
              by{" "}
              <Link to="/user/$id" params={{ id: item.user }}>
                {item.user}
              </Link>{" "}
              {item.time_ago}
            </p>
          )}
        </header>

        {item.content && (
          <div dangerouslySetInnerHTML={{ __html: item.content }} className={styles.content} />
        )}
      </div>

      {item.comments_count > 0 && (
        <section className={styles.comments}>
          {item.comments.map((comment) => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </section>
      )}
    </article>
  );
}
