import * as SunCalc from "suncalc";
import { Seasons } from "astronomy-engine";
import type { Location, Zone } from "./japan-locations";
export type Override = "auto" | "winter" | "summer" | "compare";
export const years = Array.from({ length: 151 }, (_, i) => 1950 + i);
export const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
export function lastSunday(year: number, month: number) {
  const d = new Date(Date.UTC(year, month + 1, 0));
  d.setUTCDate(d.getUTCDate() - d.getUTCDay());
  return d.getUTCDate();
}
export function transitions(year: number) {
  return {
    spring: new Date(Date.UTC(year, 2, lastSunday(year, 2), 2 - 9)),
    autumn: new Date(Date.UTC(year, 9, lastSunday(year, 9), 2 - 9)),
  };
}
export function isDST(date: Date) {
  const { spring, autumn } = transitions(date.getUTCFullYear());
  return date >= spring && date < autumn;
}
export function zoneInfo(zone: Zone, date: Date, override: Override = "auto") {
  const summer =
    override === "summer" || ((override === "auto" || override === "compare") && isDST(date));
  const standard = zone === "east" ? 10 : 9;
  return {
    summer,
    offset: standard + (summer ? 1 : 0),
    standard,
    meridian: zone === "east" ? 150 : 135,
    abbr: zone === "east" ? (summer ? "JEST" : "JET") : summer ? "JWST" : "JWT",
  };
}
export function localDate(date: Date, offset: number) {
  return new Date(date.getTime() + offset * 3600000);
}
export function isoDate(date: Date, offset = 0) {
  return localDate(date, offset).toISOString().slice(0, 10);
}
export function dateInstant(iso: string, zone: Zone) {
  const base = new Date(`${iso}T12:00:00Z`);
  return new Date(base.getTime() - zoneInfo(zone, base).offset * 3600000);
}
export function clock(date: Date | null | undefined, offset: number, seconds = false) {
  if (!date || !Number.isFinite(date.getTime())) return "—";
  return localDate(date, offset)
    .toISOString()
    .slice(11, seconds ? 19 : 16);
}
export function dateLabel(date: Date, offset = 0, long = true) {
  return localDate(date, offset).toLocaleDateString("en-US", {
    timeZone: "UTC",
    weekday: long ? "long" : "short",
    month: long ? "long" : "short",
    day: "numeric",
    year: "numeric",
  });
}
export function dms(value: number, kind: "lat" | "lon") {
  const abs = Math.abs(value),
    deg = Math.floor(abs),
    min = Math.floor((abs - deg) * 60),
    sec = ((abs - deg) * 60 - min) * 60;
  return `${deg}° ${String(min).padStart(2, "0")}′ ${sec.toFixed(1).padStart(4, "0")}″ ${kind === "lat" ? (value >= 0 ? "N" : "S") : value >= 0 ? "E" : "W"}`;
}
export function duration(ms: number) {
  if (!Number.isFinite(ms)) return "—";
  const min = Math.round(ms / 60000);
  return `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, "0")}m`;
}
export function deltaLabel(ms: number) {
  if (!Number.isFinite(ms)) return "—";
  const sec = Math.round(Math.abs(ms) / 1000);
  return `${ms >= 0 ? "+" : "−"}${Math.floor(sec / 60)}m ${String(sec % 60).padStart(2, "0")}s`;
}
export function compass(angle: number) {
  return (
    [
      "N",
      "NNE",
      "NE",
      "ENE",
      "E",
      "ESE",
      "SE",
      "SSE",
      "S",
      "SSW",
      "SW",
      "WSW",
      "W",
      "WNW",
      "NW",
      "NNW",
    ][Math.round(angle / 22.5) % 16] ?? "N"
  );
}
export function solar(location: Location, iso: string, override: Override = "auto") {
  const date = dateInstant(iso, location.zone),
    info = zoneInfo(location.zone, date, override);
  const times = SunCalc.getTimes(date, location.lat, location.lon, 0, info.offset * 60);
  const previous = new Date(date.getTime() - 86400000);
  const prevTimes = SunCalc.getTimes(
    previous,
    location.lat,
    location.lon,
    0,
    zoneInfo(location.zone, previous, override).offset * 60,
  );
  const length =
    times.sunrise && times.sunset
      ? times.sunset.getTime() - times.sunrise.getTime()
      : times.alwaysUp
        ? 86400000
        : 0;
  const prevLength =
    prevTimes.sunrise && prevTimes.sunset
      ? prevTimes.sunset.getTime() - prevTimes.sunrise.getTime()
      : prevTimes.alwaysUp
        ? 86400000
        : 0;
  return {
    times,
    info,
    date,
    length,
    diff: length - prevLength,
    altitude: SunCalc.getPosition(times.solarNoon, location.lat, location.lon).altitude,
    sunriseAz: times.sunrise
      ? SunCalc.getPosition(times.sunrise, location.lat, location.lon).azimuth
      : NaN,
    sunsetAz: times.sunset
      ? SunCalc.getPosition(times.sunset, location.lat, location.lon).azimuth
      : NaN,
  };
}
export interface Season {
  name: string;
  date: Date;
  short: string;
}
const seasonCache = new Map<number, Season[]>();
export function seasons(year: number): Season[] {
  const cached = seasonCache.get(year);
  if (cached) return cached;
  const s = Seasons(year);
  const result = [
    { name: "Spring Equinox", date: s.mar_equinox.date, short: "Spring equinox" },
    { name: "Summer Solstice", date: s.jun_solstice.date, short: "Summer solstice" },
    { name: "Autumn Equinox", date: s.sep_equinox.date, short: "Autumn equinox" },
    { name: "Winter Solstice", date: s.dec_solstice.date, short: "Winter solstice" },
  ];
  seasonCache.set(year, result);
  return result;
}
export function nextSeason(now: Date) {
  return (
    [...seasons(now.getUTCFullYear()), ...seasons(now.getUTCFullYear() + 1)].find(
      (s) => s.date > now,
    ) ?? seasons(now.getUTCFullYear() + 1)[0]
  );
}
export function nextDST(now: Date) {
  const year = now.getUTCFullYear(),
    t = transitions(year);
  if (now < t.spring)
    return { name: "Spring Forward", date: t.spring, year, month: 2, day: lastSunday(year, 2) };
  if (now < t.autumn)
    return { name: "Fall Back", date: t.autumn, year, month: 9, day: lastSunday(year, 9) };
  return {
    name: "Spring Forward",
    date: transitions(year + 1).spring,
    year: year + 1,
    month: 2,
    day: lastSunday(year + 1, 2),
  };
}
export function countdown(target: Date, now: Date) {
  const s = Math.max(0, Math.floor((target.getTime() - now.getTime()) / 1000));
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
}
export function profile(location: Location, year: number) {
  const events = seasons(year);
  const june = events.find((e) => e.name === "Summer Solstice"),
    dec = events.find((e) => e.name === "Winter Solstice");
  if (!june || !dec) return [location.setting];
  const j = solar(location, isoDate(june.date, zoneInfo(location.zone, june.date).offset)),
    d = solar(location, isoDate(dec.date, zoneInfo(location.zone, dec.date).offset));
  const meridian = location.zone === "east" ? 150 : 135,
    minutes = (meridian - location.lon) * 4,
    standard = location.zone === "east" ? "JET" : "JWT",
    summer = location.zone === "east" ? "JEST" : "JWST";
  const relation = (n: number) =>
    `${Math.abs(n).toFixed(4)} minutes ${n >= 0 ? "after" : "before"} 12:00`;
  return [
    location.setting,
    `At ${location.lat.toFixed(4)}° N, daylight changes from ${duration(d.length)} at the December winter solstice to ${duration(j.length)} at the June summer solstice in ${year}. This ${duration(j.length - d.length)} annual swing reflects the location’s latitude and Earth’s axial tilt.`,
    `At ${location.lon.toFixed(4)}° E, the location is ${Math.abs(meridian - location.lon).toFixed(4)}° ${location.lon < meridian ? "west" : "east"} of the ${meridian}° E clock meridian. Longitude alone places mean solar noon ${relation(minutes)} under ${standard} and ${relation(minutes + 60)} under ${summer}; the equation of time shifts the observed solar noon each day.`,
    `On the ${year} June solstice, sunrise is ${clock(j.times.sunrise, j.info.offset, true)} and sunset is ${clock(j.times.sunset, j.info.offset, true)} ${j.info.abbr}. On the December solstice, sunrise is ${clock(d.times.sunrise, d.info.offset, true)} and sunset is ${clock(d.times.sunset, d.info.offset, true)} ${d.info.abbr}. These SunCalc estimates follow the active March–October DST schedule, at sea level with an unobstructed horizon.`,
  ];
}
export function timetableDates(year: number, full: boolean) {
  if (!full) return months.map((_, m) => `${year}-${String(m + 1).padStart(2, "0")}-15`);
  const result: string[] = [];
  for (
    let d = new Date(Date.UTC(year, 0, 1));
    d.getUTCFullYear() === year;
    d = new Date(d.getTime() + 86400000)
  )
    result.push(isoDate(d));
  return result;
}
export const globalCities = [
  { name: "Seoul", country: "South Korea", tz: "Asia/Seoul", region: "Asia-Pacific" },
  { name: "Taipei", country: "Taiwan", tz: "Asia/Taipei", region: "Asia-Pacific" },
  { name: "Jakarta", country: "Indonesia", tz: "Asia/Jakarta", region: "Asia-Pacific" },
  { name: "Singapore", country: "Singapore", tz: "Asia/Singapore", region: "Asia-Pacific" },
  { name: "New Delhi", country: "India", tz: "Asia/Kolkata", region: "Asia-Pacific" },
  { name: "Sydney", country: "Australia", tz: "Australia/Sydney", region: "Asia-Pacific" },
  { name: "Auckland", country: "New Zealand", tz: "Pacific/Auckland", region: "Asia-Pacific" },
  { name: "Honolulu", country: "United States", tz: "Pacific/Honolulu", region: "Asia-Pacific" },
  {
    name: "Dubai",
    country: "United Arab Emirates",
    tz: "Asia/Dubai",
    region: "Middle East & Africa",
  },
  { name: "Cairo", country: "Egypt", tz: "Africa/Cairo", region: "Middle East & Africa" },
  { name: "Nairobi", country: "Kenya", tz: "Africa/Nairobi", region: "Middle East & Africa" },
  { name: "London", country: "United Kingdom", tz: "Europe/London", region: "Europe" },
  { name: "Paris", country: "France", tz: "Europe/Paris", region: "Europe" },
  { name: "Berlin", country: "Germany", tz: "Europe/Berlin", region: "Europe" },
  { name: "Stockholm", country: "Sweden", tz: "Europe/Stockholm", region: "Europe" },
  { name: "Moscow", country: "Russia", tz: "Europe/Moscow", region: "Europe" },
  { name: "New York", country: "United States", tz: "America/New_York", region: "Americas" },
  { name: "Chicago", country: "United States", tz: "America/Chicago", region: "Americas" },
  { name: "Los Angeles", country: "United States", tz: "America/Los_Angeles", region: "Americas" },
  { name: "São Paulo", country: "Brazil", tz: "America/Sao_Paulo", region: "Americas" },
];
export function worldTime(date: Date, tz: string) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: tz,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const val = (name: string) => parts.find((p) => p.type === name)?.value ?? "00";
  const offset =
    (Date.UTC(
      +val("year"),
      +val("month") - 1,
      +val("day"),
      +val("hour"),
      +val("minute"),
      +val("second"),
    ) -
      Math.floor(date.getTime() / 1000) * 1000) /
    3600000;
  return {
    time: `${val("hour")}:${val("minute")}:${val("second")}`,
    date: date.toLocaleDateString("en-US", {
      timeZone: tz,
      month: "short",
      day: "numeric",
      year: "numeric",
    }),
    offset,
    daytime: +val("hour") >= 6 && +val("hour") < 18,
  };
}
