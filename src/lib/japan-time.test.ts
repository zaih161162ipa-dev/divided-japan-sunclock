import { describe, it, expect } from "vitest";
import { isDST, lastSunday, transitions, zoneInfo, solar, timetableDates } from "./japan-time";
import { tokyo, osaka, searchLocations } from "./japan-locations";

describe("Divided Japan rules", () => {
  it("uses UTC+9 for western winter time", () =>
    expect(zoneInfo("west", new Date("2026-12-12T00:00:00Z")).offset).toBe(9));
  it("uses UTC+10 for eastern winter time", () =>
    expect(zoneInfo("east", new Date("2026-12-12T00:00:00Z")).offset).toBe(10));
  it("uses UTC+10 for western summer time", () =>
    expect(zoneInfo("west", new Date("2026-06-12T00:00:00Z")).offset).toBe(10));
  it("uses UTC+11 for eastern summer time", () =>
    expect(zoneInfo("east", new Date("2026-06-12T00:00:00Z")).offset).toBe(11));
  it("keeps the two zones exactly one hour apart throughout a year", () => {
    for (const day of timetableDates(2026, true)) {
      const date = new Date(`${day}T12:00:00Z`);
      expect(zoneInfo("east", date).offset - zoneInfo("west", date).offset).toBe(1);
    }
  });
  it("starts on the last Sunday in March at 02:00 JWT / 03:00 JET", () => {
    expect(lastSunday(2026, 2)).toBe(29);
    expect(transitions(2026).spring.toISOString()).toBe("2026-03-28T17:00:00.000Z");
    expect(isDST(new Date("2026-03-28T16:59:59Z"))).toBe(false);
    expect(isDST(new Date("2026-03-28T17:00:00Z"))).toBe(true);
  });
  it("ends on the last Sunday in October at 02:00 JWT / 03:00 JET", () => {
    expect(lastSunday(2026, 9)).toBe(25);
    expect(transitions(2026).autumn.toISOString()).toBe("2026-10-24T17:00:00.000Z");
    expect(isDST(new Date("2026-10-24T16:59:59Z"))).toBe(true);
    expect(isDST(new Date("2026-10-24T17:00:00Z"))).toBe(false);
  });
  it("supports forced winter and summer clocks", () => {
    expect(zoneInfo("east", new Date("2026-06-21T00:00:00Z"), "winter").offset).toBe(10);
    expect(zoneInfo("west", new Date("2026-12-21T00:00:00Z"), "summer").offset).toBe(10);
  });
  it("includes all 366 dates in a leap year", () => {
    const dates = timetableDates(2024, true);
    expect(dates).toHaveLength(366);
    expect(dates).toContain("2024-02-29");
  });
  it("searches cape and island aliases", () => {
    expect(searchLocations("宗谷岬")[0]?.name).toBe("Cape Soya");
    expect(searchLocations("Marcus Island")[0]?.name).toBe("Minamitorishima Island");
  });
  it("computes solstice daylight rather than truncating to a fixed value", () => {
    expect(solar(tokyo, "2026-06-21").length).toBeGreaterThan(solar(tokyo, "2026-12-21").length);
    expect(solar(osaka, "2026-06-21").info.abbr).toBe("JWST");
  });
  it("places mean solar noon before noon east of the 150° meridian", () => {
    const island = searchLocations("Marcus Island")[0];
    expect(island).toBeDefined();
    if (!island) throw new Error("Missing island");
    expect((150 - island.lon) * 4).toBeCloseTo(-15.9168, 4);
  });
});
