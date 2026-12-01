import { describe, expect, it } from "vitest";
import { CALENDAR, EVENTS, SCENE_DURATIONS } from "@/config";
import { buildIcs } from "@/lib/ics";

describe("invitation config", () => {
  it("has 10 scenes with the last one staying", () => {
    expect(SCENE_DURATIONS).toEqual([3000, 3000, 4000, 4000, 4500, 4500, 4500, 4500, 4500, null]);
  });
  it("December 2026 starts on Tuesday", () => {
    expect(new Date(2026, 11, 1).getDay()).toBe(CALENDAR.firstWeekday);
  });
  it("Nikah on 19th and Walima on 21st", () => {
    expect(EVENTS.map((e) => [e.id, e.day])).toEqual([["nikah", 19], ["walima", 21]]);
  });
});

describe("ICS generator", () => {
  it("converts Nikah IST times to UTC", () => {
    const ics = buildIcs(EVENTS[0]!);
    expect(ics).toContain("DTSTART:20261219T140000Z");
    expect(ics).toContain("DTEND:20261219T170000Z");
    expect(ics).toContain("LOCATION:Kinjal Wedding Lawn\\, Opp. Mek Company\\, Mumbra");
  });
  it("converts Walima IST times to UTC", () => {
    const ics = buildIcs(EVENTS[1]!);
    expect(ics).toContain("DTSTART:20261221T140000Z");
    expect(ics).toContain("DTEND:20261221T170000Z");
    expect(ics.startsWith("BEGIN:VCALENDAR")).toBe(true);
    expect(ics).toContain("END:VEVENT");
  });
});
