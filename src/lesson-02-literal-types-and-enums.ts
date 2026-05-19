export type ArticleStatus = "draft" | "published" | "archived";

export type StatusMetadata = {
  label: string;
  color: "gray" | "green" | "slate";
};

export const STATUS_METADATA: Record<ArticleStatus, StatusMetadata> = {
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
