export type SubmissionDraft = {
  title: string;
  priority: "low" | "medium" | "high";
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function isSubmissionDraft(value: unknown): value is SubmissionDraft {
  if (!isRecord(value)) {
    return false;
  }

  return (
    typeof value.title === "string" &&
    ["low", "medium", "high"].includes(String(value.priority))
  );
}

export function normalizeSubmissionDraft(value: unknown): SubmissionDraft | null {
  if (!isSubmissionDraft(value)) {
    return null;
  }

  return {
    title: value.title.trim(),
    priority: value.priority
  };
}
