import { describe, expect, it } from "vitest";

import {
  activityKinds,
  entryCards,
  leaderboardGroups,
  submissionSubtypes,
} from "@/lib/class-rules";

describe("class type rules", () => {
  it("shows sessions, attendance and leaderboard on every class", () => {
    for (const type of ["hifz", "other"] as const) {
      expect(entryCards(type)).toEqual(
        expect.arrayContaining(["sessions", "attendance", "leaderboard"]),
      );
    }
  });

  it("adds the daily log and weekly overview to Hifz classes, and no tasks", () => {
    expect(entryCards("hifz")).toEqual(expect.arrayContaining(["dailyLog", "weeklyOverview"]));
    expect(entryCards("hifz")).not.toContain("tasks");
  });

  it("adds tasks to other classes, and no daily log", () => {
    expect(entryCards("other")).toContain("tasks");
    expect(entryCards("other")).not.toContain("dailyLog");
    expect(entryCards("other")).not.toContain("weeklyOverview");
  });

  it("ranks only memorization in Hifz and two groups elsewhere", () => {
    expect(leaderboardGroups("hifz")).toEqual(["memorization"]);
    expect(leaderboardGroups("other")).toEqual(["memorization", "recitation"]);
  });

  it("never offers tavashih or any submission task in a Hifz class", () => {
    expect(submissionSubtypes("hifz")).not.toContain("tavashih");
    expect(activityKinds("hifz")).toEqual(["memorization"]);
    expect(submissionSubtypes("other")).toContain("tavashih");
  });
});
