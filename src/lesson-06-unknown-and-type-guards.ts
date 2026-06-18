export type SubmissionDraft = {
  title: string;
  priority: "low" | "medium" | "high";
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

// TODO: Lesson 6 - Change this return type to a type predicate (value is SubmissionDraft)
// and implement the missing checks for 'title' and 'priority'.
export function isSubmissionDraft(value: unknown): boolean {
  if (!isRecord(value)) {
    return false;
  }

  // Add checks for title and priority here
  return false;
}

// TODO: Lesson 6 - Change 'any' to 'unknown' to secure the input.
export function normalizeSubmissionDraft(value: any): SubmissionDraft | null {
  if (!isSubmissionDraft(value)) {
    return null;
  }

  return {
    title: value.title.trim(),
    priority: value.priority,
  };
}
