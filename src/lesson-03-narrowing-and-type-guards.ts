export type TaskDraft = {
  title: string;
  priority: "low" | "medium" | "high";
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isTaskDraft(value: unknown): value is TaskDraft {
  // TODO: Lesson 3 - prove each required field before returning true.
  if (!isRecord(value)) {
    return false;
  }

  return typeof value.title === "string";
}

export function normalizeTaskDraft(value: unknown): TaskDraft | null {
  if (!isTaskDraft(value)) {
    return null;
  }

  return {
    title: value.title.trim(),
    priority: value.priority
  };
}
