import { createFileRoute, Link } from "@tanstack/react-router";
import { getItem } from "../../api/hn";
import { timeAgo } from "../../utils/time";
import { getDomain } from "../../utils/url";
import Comment from "./-Comment";
import styles from "./-Item.module.css";

export const Route = createFileRoute("/item/$id")({
  component: ItemPage,
  loader: ({ params }) => getItem(params.id),
});

function ItemPage() {
  const item = Route.useLoaderData();

  return (
    <article>
      <title>{`${item.title} | Hacker News`}</title>

      <div className={styles.item}>
        <header>
          <h1 className={styles.heading}>
            {item.url ? (
              <a href={item.url} className="">
                {item.title}
              </a>
            ) : (
              item.title
            )}
          </h1>
          {item.url && <span className={styles.domain}>{getDomain(item.url)}</span>}
          {item.type === "job" ? (
            <p className={styles.meta}>{timeAgo(item.created_at_i)}</p>
          ) : (
            <p className={styles.meta}>
              {item.points} {item.points === 1 ? "point " : "points "}
              by{" "}
              <Link to="/user/$id" params={{ id: item.author }}>
                {item.author}
              </Link>{" "}
              {timeAgo(item.created_at_i)}
            </p>
          )}
        </header>

        {item.text && (
          <div dangerouslySetInnerHTML={{ __html: item.text }} className={styles.content} />
        )}
      </div>

      {item.children.length > 0 && (
        <section className={styles.comments}>
          {item.children.map((comment) => (
            <Comment key={comment.id} comment={comment} />
          ))}
        </section>
      )}
    </article>
  );
}
