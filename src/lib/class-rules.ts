// What a class offers depends only on its type. Every screen reads these rules, never its own copy.
export type ClassType = "hifz" | "other";
export type EntryCard =
  | "sessions"
  | "attendance"
  | "leaderboard"
  | "dailyLog"
  | "weeklyOverview"
  | "tasks";
export type ActivityKind = "memorization" | "submission";
export type Subtype = "recitation" | "reading" | "tavashih" | "tartil" | "anthem";

const ALWAYS: EntryCard[] = ["sessions", "attendance", "leaderboard"];

export function entryCards(type: ClassType): EntryCard[] {
  return type === "hifz" ? [...ALWAYS, "dailyLog", "weeklyOverview"] : [...ALWAYS, "tasks"];
}

export function activityKinds(type: ClassType): ActivityKind[] {
  // Memorization review exists only in Hifz; other classes work only through submission tasks.
  return type === "hifz" ? ["memorization"] : ["submission"];
}

export function submissionSubtypes(type: ClassType): Subtype[] {
  return type === "hifz" ? [] : ["recitation", "reading", "tavashih", "tartil", "anthem"];
}
