type ImportedStatus = "todo" | "doing" | "done";

type ImportedTask = {
  title: string;
  status: ImportedStatus;
};

type StatusMetadata = {
  label: string;
  rank: number;
};

const STATUS_METADATA = {
  todo: { label: "To do", rank: 1 },
  doing: { label: "Doing", rank: 2 },
  done: { label: "Done", rank: 3 }
} satisfies Record<ImportedStatus, StatusMetadata>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isImportedStatus(value: unknown): value is ImportedStatus {
  return value === "todo" || value === "doing" || value === "done";
}

export function parseImportedTask(value: unknown): ImportedTask | null {
  if (!isRecord(value)) {
    return null;
  }

  if (typeof value.title !== "string" || !isImportedStatus(value.status)) {
    return null;
  }

  return {
    title: value.title,
    status: value.status
  };
}

export function getImportedStatusLabel(status: ImportedStatus): string {
  return STATUS_METADATA[status].label;
}
