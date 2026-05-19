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

// TODO: Lesson 1 - make this helper generic so it preserves the concrete item type.
export function findById(
  items: Identifiable[],
  id: string
): Identifiable | undefined {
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
