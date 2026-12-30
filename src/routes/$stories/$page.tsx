import { createFileRoute, Link } from "@tanstack/react-router";
import styles from "./-Story.module.css";

interface Story {
  id: number;
  title: string;
  points?: number;
  user: string;
  time: number;
  time_ago: string;
  comments_count: number;
  type: string;
  url: string;
  domain?: string;
}

const endpoints: Record<string, string> = {
  top: "news",
  new: "newest",
  ask: "ask",
  show: "show",
  jobs: "jobs",
};

export const Route = createFileRoute("/$stories/$page")({
  component: Stories,
  loader: async ({ params }): Promise<Story[]> => {
    const res = await fetch(
      `https://api.hnpwa.com/v0/${endpoints[params.stories]}/${params.page}.json`,
    );
    return await res.json();
  },
});

function Stories() {
  const stories = Route.useLoaderData();
  const { stories: path, page } = Route.useParams();

  const start = 1 + (+page - 1) * 30;

  return (
    <>
      {stories.map((story, index) => (
        <article key={index} className={styles.story}>
          <h1 className={styles.heading}>
            {story.domain ? (
              <>
                <a href={story.url}>{story.title}</a>{" "}
                <span className={styles.domain}>({story.domain})</span>
              </>
            ) : (
              <Link to="/item/$id" params={{ id: String(story.id) }}>
                {story.title}
              </Link>
            )}
          </h1>

          {story.type === "job" ? (
            <p className={styles.meta}>{story.time_ago}</p>
          ) : (
            <p className={styles.meta}>
              {story.points} {story.points === 1 ? "point " : "points "}
              by{" "}
              <Link to="/user/$id" params={{ id: story.user }}>
                {story.user}
              </Link>{" "}
              {story.time_ago} |{" "}
              <Link to="/item/$id" params={{ id: String(story.id) }}>
                {story.comments_count} {story.comments_count === 1 ? "comment" : "comments"}
              </Link>
            </p>
          )}

          <span className={styles.index}>{start + index}</span>
        </article>
      ))}

      <Link to="/$stories/$page" params={{ stories: path, page: String(+page + 1) }}>
        Page {+page + 1} &gt;&gt;
      </Link>
    </>
  );
}
