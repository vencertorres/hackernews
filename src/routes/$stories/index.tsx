import {
  createFileRoute,
  Link,
  notFound,
  stripSearchParams,
  type SearchSchemaInput,
} from "@tanstack/react-router";
import { getKind, getStories } from "../../api/hn";
import { isStoryPath } from "../../api/types";
import { timeAgo } from "../../utils/time";
import { getDomain } from "../../utils/url";
import styles from "./-Story.module.css";

export const Route = createFileRoute("/$stories/")({
  component: StoriesPage,
  validateSearch: (search: { page?: number } & SearchSchemaInput) => {
    const page = Number(search.page);

    return {
      page: Number.isInteger(page) && page > 0 ? page : 1,
    };
  },
  search: {
    middlewares: [stripSearchParams({ page: 1 })],
  },
  loaderDeps: ({ search: { page } }) => ({
    page,
  }),
  loader: ({ params, deps: { page } }) => {
    if (!isStoryPath(params.stories)) throw notFound();
    return getStories(params.stories, page);
  },
});

function StoriesPage() {
  const { stories, hasMore } = Route.useLoaderData();
  const { page } = Route.useSearch();

  const start = 1 + (Number(page || 1) - 1) * 30;

  return (
    <>
      {stories.map((story, index) => (
        <article key={story.objectID} className={styles.story}>
          <h1 className={styles.heading}>
            {story.url ? (
              <>
                <a href={story.url}>{story.title}</a>{" "}
                <span className={styles.domain}>({getDomain(story.url)})</span>
              </>
            ) : (
              <Link to="/item/$id" params={{ id: String(story.objectID) }}>
                {story.title}
              </Link>
            )}
          </h1>

          {getKind(story) === "job" ? (
            <p className={styles.meta}>{timeAgo(story.created_at_i)}</p>
          ) : (
            <p className={styles.meta}>
              {story.points} {story.points === 1 ? "point " : "points "}
              by{" "}
              <Link to="/user/$id" params={{ id: story.author }}>
                {story.author}
              </Link>{" "}
              {timeAgo(story.created_at_i)} |{" "}
              <Link to="/item/$id" params={{ id: String(story.objectID) }}>
                {story.num_comments} {story.num_comments === 1 ? "comment" : "comments"}
              </Link>
            </p>
          )}

          <span className={styles.index}>{start + index}</span>
        </article>
      ))}

      {hasMore && (
        <Link from={Route.fullPath} search={{ page: page + 1 }}>
          More
        </Link>
      )}
    </>
  );
}
