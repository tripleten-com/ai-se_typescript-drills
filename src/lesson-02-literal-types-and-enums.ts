export type ArticleStatus = "draft" | "published" | "archived";

export type StatusMetadata = {
  label: string;
  color: "gray" | "green" | "slate";
};

// TODO: Lesson 2 - tie this metadata object to ArticleStatus so every status is covered.
export const STATUS_METADATA: Record<string, StatusMetadata> = {
  draft: {
    label: "Draft",
    color: "gray"
  },
  published: {
    label: "Published",
    color: "green"
  },
  archived: {
    label: "Archived",
    color: "slate"
  }
};

export function getStatusLabel(status: ArticleStatus): string {
  return STATUS_METADATA[status].label;
}
