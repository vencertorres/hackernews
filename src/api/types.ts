type BaseItem = {
  id: number;
  author: string;
  created_at: string;
  created_at_i: number;
  story_id: number;
  options: number[];
  children: CommentItem[];
};

export type StoryItem = BaseItem & {
  type: "story" | "job";
  title: string;
  url: string | null;
  text: string | null;
  points: number;
  parent_id: null;
};

export type CommentItem = BaseItem & {
  type: "comment";
  title: null;
  url: null;
  text: string | null;
  points: null;
  parent_id: number;
};

export type Item = StoryItem | CommentItem;

export interface User {
  id: string;
  created: number;
  about: string;
  karma: number;
}

export const STORY_LISTS = {
  top: "topstories",
  new: "newstories",
  best: "beststories",
  ask: "askstories",
  show: "showstories",
  jobs: "jobstories",
} as const;

export type StoryHit = {
  objectID: string;
  title: string;
  url?: string;
  author: string;
  points: number;
  num_comments: number | null;
  created_at: string;
  created_at_i: number;
  _tags: string[];
};

export type StoryPath = keyof typeof STORY_LISTS;

export function isStoryPath(value: string): value is StoryPath {
  return Object.hasOwn(STORY_LISTS, value);
}
