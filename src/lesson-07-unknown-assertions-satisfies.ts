type ImportedStatus = "todo" | "doing" | "done";

type ImportedTask = {
  title: string;
  status: ImportedStatus;
};

type StatusMetadata = {
  label: string;
  rank: number;
};

// TODO: Lesson 7 - use satisfies so metadata is checked without hiding specific values.
const STATUS_METADATA = {
  todo: { label: "To do", rank: 1 },
  doing: { label: "Doing", rank: 2 },
  done: { label: "Done", rank: 3 }
} as Record<ImportedStatus, StatusMetadata>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isImportedStatus(value: unknown): value is ImportedStatus {
  return value === "todo" || value === "doing" || value === "done";
}

export function parseImportedTask(value: unknown): ImportedTask | null {
  // TODO: Lesson 7 - narrow unknown input before reading fields instead of asserting broadly.
  const maybeTask = value as Partial<ImportedTask>;

  if (!isRecord(maybeTask)) {
    return null;
  }

  if (
    typeof maybeTask.title !== "string" ||
    !isImportedStatus(maybeTask.status)
  ) {
    return null;
  }

  return {
    title: maybeTask.title,
    status: maybeTask.status
  };
}

export function getImportedStatusLabel(status: ImportedStatus): string {
  return STATUS_METADATA[status].label;
}
