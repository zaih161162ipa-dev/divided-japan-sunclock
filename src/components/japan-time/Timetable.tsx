import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Location } from "@/lib/japan-locations";
import {
  clock,
  dateLabel,
  deltaLabel,
  duration,
  lastSunday,
  months,
  solar,
  timetableDates,
  years,
  type Override,
} from "@/lib/japan-time";
import { changeYear } from "./Astronomy";
interface Props {
  location: Location;
  date: string;
  onDate: (date: string) => void;
  override: Override;
}
export function Timetable({ location, date, onDate, override }: Props) {
  const year = Number(date.slice(0, 4)),
    [full, setFull] = useState(false),
    [month, setMonth] = useState(-1);
  const dates = useMemo(() => timetableDates(year, full), [year, full]);
  const rows = useMemo(
    () =>
      dates.map((iso, i) => {
        const d = solar(location, iso, override);
        const previous =
          !full && i > 0
            ? solar(location, dates[i - 1] ?? iso, override)
            : !full
              ? solar(location, `${year - 1}-12-15`, override)
              : undefined;
        const diff = previous ? d.length - previous.length : d.diff;
        const spring = `${year}-03-${String(lastSunday(year, 2)).padStart(2, "0")}`,
          autumn = `${year}-10-${String(lastSunday(year, 9)).padStart(2, "0")}`;
        return {
          iso,
          d,
          diff,
          event: iso === spring ? "Spring Forward" : iso === autumn ? "Fall Back" : "",
        };
      }),
    [location, year, dates, full, override],
  );
  const visible = rows.filter(
    (r) => !full || month === -1 || Number(r.iso.slice(5, 7)) === month + 1,
  );
  const dayCount = timetableDates(year, true).length;
  const range = (a: Date | null, b: Date | null, offset: number) =>
    `${clock(a, offset)}–${clock(b, offset)}`;
  const exportCSV = () => {
    const headers = [
      "Date",
      "Zone",
      "Sunrise",
      "Sunset",
      "Daylight",
      "Daylight Diff",
      "Solar noon",
      "Civil twilight",
      "Nautical twilight",
      "Astronomical twilight",
    ];
    const values = visible.map(({ iso, d, diff }) => {
      const { times: t, info } = d;
      return [
        iso,
        info.abbr,
        clock(t.sunrise, info.offset, true),
        clock(t.sunset, info.offset, true),
        duration(d.length),
        deltaLabel(diff),
        clock(t.solarNoon, info.offset, true),
        range(t.dawn, t.dusk, info.offset),
        range(t.nauticalDawn, t.nauticalDusk, info.offset),
        range(t.nightEnd, t.night, info.offset),
      ];
    });
    const csv = [headers, ...values]
      .map((row) => row.map((v) => `"${v.replaceAll('"', '""')}"`).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
        new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" }),
      ),
      a = document.createElement("a");
    a.href = url;
    a.download = `${location.name.replaceAll(" ", "-")}-${year}-${full ? "daily" : "monthly"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <section className="panel">
      <div className="panel-head timetable-head">
        <div>
          <h2 className="panel-heading">
            <CalendarDays />
            Sun & DST timetable — {location.name}, {year}
          </h2>
          <p className="panel-subtitle">
            {dayCount} days · DST Mar {lastSunday(year, 2)} → Oct {lastSunday(year, 9)} · times in
            local {location.zone === "east" ? "JET / JEST" : "JWT / JWST"}
            {override === "winter" || override === "summer" ? ` · Forced ${override} time` : ""}
          </p>
        </div>
        <div className="table-controls">
          <Button
            variant="tool"
            size="icon"
            aria-label="Previous year"
            title="Previous year"
            disabled={year === 1950}
            onClick={() => onDate(changeYear(date, year - 1))}
          >
            <ChevronLeft />
          </Button>
          <select
            aria-label="Timetable year"
            value={year}
            onChange={(e) => onDate(changeYear(date, Number(e.target.value)))}
          >
            {years.map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
          <Button
            variant="tool"
            size="icon"
            aria-label="Next year"
            title="Next year"
            disabled={year === 2100}
            onClick={() => onDate(changeYear(date, year + 1))}
          >
            <ChevronRight />
          </Button>
          <Button variant="tool" onClick={exportCSV}>
            <Download />
            Export CSV
          </Button>
        </div>
      </div>
      <div className="panel-content">
        <div className="table-mode">
          <div className="segmented">
            <Button
              variant={!full ? "selected" : "ghost"}
              aria-pressed={!full}
              onClick={() => setFull(false)}
            >
              12-Month Summary
            </Button>
            <Button
              variant={full ? "selected" : "ghost"}
              aria-pressed={full}
              onClick={() => setFull(true)}
            >
              Full Year ({dayCount} Days)
            </Button>
          </div>
          <span className="text-muted-foreground text-[9px]">
            {full ? "Daily astronomical events" : "15th of each month"}
          </span>
        </div>
        {full && (
          <div className="month-filters">
            {["All", ...months].map((m, i) => (
              <Button
                key={m}
                variant={month === i - 1 ? "selected" : "ghost"}
                onClick={() => setMonth(i - 1)}
              >
                {m}
              </Button>
            ))}
          </div>
        )}
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Date",
                  "Zone",
                  "Sunrise",
                  "Sunset",
                  "Daylight",
                  "Daylight Diff",
                  "Solar noon",
                  "Civil twilight",
                  "Nautical twilight",
                  "Ast. twilight",
                ].map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map(({ iso, d, diff, event }) => {
                const { times: t, info } = d;
                return (
                  <tr
                    key={iso}
                    tabIndex={0}
                    aria-label={`Inspect ${iso}`}
                    className={date === iso ? "selected-row" : ""}
                    onClick={() => onDate(iso)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onDate(iso);
                      }
                    }}
                  >
                    <td>
                      <span className="font-medium">
                        {dateLabel(d.date, info.offset, false).replace(/^\w+, /, "")}
                      </span>
                      {event && (
                        <span className="badge amber ml-2">
                          {event} {iso.slice(5)}
                        </span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${info.summer ? "amber" : location.zone}`}>
                        {info.abbr}
                      </span>
                    </td>
                    <td>{clock(t.sunrise, info.offset)}</td>
                    <td>{clock(t.sunset, info.offset)}</td>
                    <td>{duration(d.length)}</td>
                    <td className={diff >= 0 ? "positive" : "negative"}>{deltaLabel(diff)}</td>
                    <td>{clock(t.solarNoon, info.offset)}</td>
                    <td>{range(t.dawn, t.dusk, info.offset)}</td>
                    <td>{range(t.nauticalDawn, t.nauticalDusk, info.offset)}</td>
                    <td>{range(t.nightEnd, t.night, info.offset)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>
            {visible.length} {full ? "days" : "months"} · SunCalc astronomical estimates
          </span>
          <span>
            {full ? "Difference vs. previous day" : "Difference vs. previous month’s 15th"}
          </span>
        </div>
      </div>
    </section>
  );
}
