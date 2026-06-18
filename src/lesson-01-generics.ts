type Identifiable = {
  id: string;
};

export type Article = {
  id: string;
  title: string;
  isPublished: boolean;
};

export type UserSummary = {
  id: string;
  name: string;
  role: string;
};

// TODO: Lesson 1 - make this helper generic so it preserves the concrete item type.
export function findById<T extends Identifiable>(
  items: T[],
  id: string,
): T | undefined {
  return items.find((item) => item.id === id);
}

const articles: Article[] = [
  { id: "a1", title: "TypeScript Contracts", isPublished: false },
];

const users: UserSummary[] = [{ id: "u1", name: "Avery", role: "owner" }];

export const selectedArticle = findById(articles, "a1");
export const selectedUser = findById(users, "u1");
