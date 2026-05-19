type Identifiable = {
  id: string;
};

export type Article = Identifiable & {
  title: string;
  status: "draft" | "published";
};

export type UserSummary = Identifiable & {
  name: string;
  role: "owner" | "member";
};

export function findById<T extends Identifiable>(
  items: T[],
  id: string
): T | undefined {
  return items.find((item) => item.id === id);
}

const articles: Article[] = [
  { id: "a1", title: "TypeScript Contracts", status: "draft" }
];

const users: UserSummary[] = [
  { id: "u1", name: "Avery", role: "owner" }
];

export const selectedArticle = findById(articles, "a1");
export const selectedUser = findById(users, "u1");
