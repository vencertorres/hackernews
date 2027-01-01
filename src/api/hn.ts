import { notFound } from "@tanstack/react-router";
import { STORY_LISTS, type Item, type StoryHit, type StoryPath, type User } from "./types";

const FIREBASE = "https://hacker-news.firebaseio.com/v0";
const ALGOLIA = "https://hn.algolia.com/api/v1";

const PAGE_SIZE = 30;
const ID_TTL = 60_000;

const idCache = new Map<StoryPath, { ids: number[]; time: number }>();

async function get<T>(url: string): Promise<T> {
  const res = await fetch(url);
  if (res.status === 404) throw notFound();
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

export function getItem(id: string | number) {
  return get<Item>(`${ALGOLIA}/items/${id}`);
}

export function getUser(id: string | number) {
  return get<User>(`${FIREBASE}/user/${id}.json`);
}

async function getStoryIds(path: StoryPath) {
  const cached = idCache.get(path);
  if (cached && Date.now() - cached.time < ID_TTL) return cached.ids;

  const ids = await get<number[]>(`${FIREBASE}/${STORY_LISTS[path]}.json`);
  idCache.set(path, { ids, time: Date.now() });
  return ids;
}

async function getJobs(page: number) {
  const { hits, nbPages } = await get<{ hits: StoryHit[]; nbPages: number }>(
    `${ALGOLIA}/search_by_date?tags=job&hitsPerPage=${PAGE_SIZE}&page=${page - 1}`,
  );
  const start = (page - 1) * PAGE_SIZE;

  return {
    stories: hits.map((hit, i) => ({ ...hit, rank: start + i + 1 })),
    hasMore: page < nbPages,
  };
}

export async function getStories(path: StoryPath, page: number) {
  if (path === "jobs") return getJobs(page);
  const allIds = await getStoryIds(path);
  const start = (page - 1) * PAGE_SIZE;
  const ids = allIds.slice(start, start + PAGE_SIZE);
  const hasMore = allIds.length > start + PAGE_SIZE;
  if (ids.length === 0) return { stories: [], hasMore };

  const tags = `(${ids.map((id) => `story_${id}`).join(",")})`;
  const { hits } = await get<{ hits: StoryHit[] }>(
    `${ALGOLIA}/search?tags=${tags}&hitsPerPage=${ids.length}`,
  );

  const byId = new Map(hits.map((h) => [Number(h.objectID), h]));
  return { stories: ids.flatMap((id) => byId.get(id) ?? []), hasMore };
}

export function getKind(hit: StoryHit) {
  if (hit._tags.includes("job")) return "job";
  if (hit._tags.includes("ask_hn")) return "ask";
  if (hit._tags.includes("show_hn")) return "show";
  return "story";
}
