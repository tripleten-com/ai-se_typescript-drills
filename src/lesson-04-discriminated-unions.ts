export type RequestState<T> =
  | { status: "idle" }
  | { status: "loading" }
  // TODO: Lesson 4 - add the success and error variants needed by the formatter.
  | { status: "success"; data: T };

export function formatRequestState<T>(state: RequestState<T>): string {
  switch (state.status) {
    case "idle":
      return "Ready";
    case "loading":
      return "Loading";
    case "success":
      return "Loaded";
    default: {
      const exhaustiveCheck: never = state;
      return exhaustiveCheck;
    }
  }
}

export const exampleState: RequestState<string[]> = {
  status: "success",
  data: ["one", "two"]
};
