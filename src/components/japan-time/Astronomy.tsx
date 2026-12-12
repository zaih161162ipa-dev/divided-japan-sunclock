import { useMemo } from "react";
import {
  Sunrise,
  Sunset,
  Sun,
  Clock3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Moon,
  Stars,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Location } from "@/lib/japan-locations";
import {
  clock,
  compass,
  dateLabel,
  deltaLabel,
  duration,
  isoDate,
  localDate,
  seasons,
  solar,
  years,
  zoneInfo,
  type Override,
} from "@/lib/japan-time";
export function changeYear(iso: string, year: number) {
  const month = Number(iso.slice(5, 7)),
    day = Number(iso.slice(8, 10)),
    maxDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${year}-${String(month).padStart(2, "0")}-${String(Math.min(day, maxDay)).padStart(2, "0")}`;
}
export function shiftDay(iso: string, n: number) {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return isoDate(d);
}
interface Props {
  location: Location;
  date: string;
  onDate: (date: string) => void;
  now: Date;
  override: Override;
}
export function AstronomyCard({ location, date, onDate, now, override }: Props) {
  const data = useMemo(() => solar(location, date, override), [location, date, override]),
    { times, info } = data;
  const year = Number(date.slice(0, 4));
  const today = isoDate(now, zoneInfo(location.zone, now, override).offset),
    isToday = date === today;
  const pair = (a: Date | null, b: Date | null) => (
    <div className="astro-pair">
      <div>
        <div className="astro-value">{clock(a, info.offset)}</div>
        <div className="astro-detail">Dawn</div>
      </div>
      <div>
        <div className="astro-value">{clock(b, info.offset)}</div>
        <div className="astro-detail">Dusk</div>
      </div>
    </div>
  );
  return (
    <section className="panel" id="astronomy-summary">
      <div className="panel-head">
        <div>
          <h2 className="panel-heading">
            <Sun />
            {isToday
              ? "Today's astronomical summary"
              : `Astronomical summary — ${dateLabel(data.date, info.offset, false)}`}
          </h2>
          <p className="panel-subtitle">
            {location.name} · {location.lat.toFixed(4)}° N, {location.lon.toFixed(4)}° E · times in{" "}
            <span className={`text-${location.zone}`}>{info.abbr}</span>
          </p>
        </div>
        <span className="badge amber">
          <Sun className="size-3" />
          SunCalc
        </span>
      </div>
      <div className="panel-content">
        <div className="date-toolbar">
          <CalendarDays className="size-4 text-muted-foreground" />
          <select
            aria-label="Astronomy year"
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
            title="Previous day"
            aria-label="Previous day"
            disabled={date === "1950-01-01"}
            onClick={() => onDate(shiftDay(date, -1))}
          >
            <ChevronLeft />
          </Button>
          <input
            type="date"
            aria-label="Inspected date"
            min="1950-01-01"
            max="2100-12-31"
            value={date}
            onChange={(e) => {
              if (
                e.target.value &&
                e.target.value >= "1950-01-01" &&
                e.target.value <= "2100-12-31"
              )
                onDate(e.target.value);
            }}
          />
          <Button
            variant="tool"
            size="icon"
            title="Next day"
            aria-label="Next day"
            disabled={date === "2100-12-31"}
            onClick={() => onDate(shiftDay(date, 1))}
          >
            <ChevronRight />
          </Button>
          <Button variant="ghost" onClick={() => onDate(today)}>
            <RotateCcw />
            Today
          </Button>
        </div>
        <div className="season-presets">
          {seasons(year).map((event, i) => (
            <Button
              key={event.name}
              variant="tool"
              onClick={() =>
                onDate(isoDate(event.date, zoneInfo(location.zone, event.date, override).offset))
              }
            >
              {i % 2 === 0 ? <Sunrise /> : <Sun />}
              {event.short}
            </Button>
          ))}
        </div>
        <div className="astronomy-metrics">
          <div className="astro-metric">
            <div className="astro-title">
              <Sunrise />
              Sunrise & sunset
            </div>
            <div className="astro-pair">
              <div>
                <div className="astro-value">{clock(times.sunrise, info.offset)}</div>
                <div className="astro-detail">
                  {data.sunriseAz.toFixed(1)}° {compass(data.sunriseAz)}
                </div>
              </div>
              <div>
                <div className="astro-value">{clock(times.sunset, info.offset)}</div>
                <div className="astro-detail">
                  {data.sunsetAz.toFixed(1)}° {compass(data.sunsetAz)}
                </div>
              </div>
            </div>
          </div>
          <div className="astro-metric">
            <div className="astro-title">
              <Clock3 />
              Daylight duration
            </div>
            <div className="astro-main">
              <div className="astro-value">{duration(data.length)}</div>
            </div>
            <div className={`astro-detail ${data.diff >= 0 ? "positive" : "negative"}`}>
              {deltaLabel(data.diff)}{" "}
              <span className="text-muted-foreground">vs. previous day</span>
            </div>
          </div>
          <div className="astro-metric">
            <div className="astro-title">
              <Sun />
              Solar noon
            </div>
            <div className="astro-main">
              <div className="astro-value">{clock(times.solarNoon, info.offset)}</div>
              <span className="text-amber text-xs">{data.altitude.toFixed(1)}°</span>
            </div>
            <div className="astro-detail">Maximum solar altitude</div>
          </div>
          <div className="astro-metric">
            <div className="astro-title">
              <Sunset />
              Civil twilight
            </div>
            {pair(times.dawn, times.dusk)}
          </div>
          <div className="astro-metric">
            <div className="astro-title">
              <Moon />
              Nautical twilight
            </div>
            {pair(times.nauticalDawn, times.nauticalDusk)}
          </div>
          <div className="astro-metric">
            <div className="astro-title">
              <Stars />
              Astronomical twilight
            </div>
            {pair(times.nightEnd, times.night)}
          </div>
        </div>
        <DaylightChart location={location} date={date} now={now} override={override} />
      </div>
    </section>
  );
}
function DaylightChart({ location, date, now, override }: Omit<Props, "onDate">) {
  const { times, info } = solar(location, date, override),
    start = new Date(`${date}T00:00:00Z`).getTime() - info.offset * 3600000;
  const minutes = (d: Date | null) =>
    d ? Math.max(0, Math.min(1440, (d.getTime() - start) / 60000)) : 0;
  const phases = [
    { end: minutes(times.nightEnd), name: "night" },
    { end: minutes(times.nauticalDawn), name: "astronomical" },
    { end: minutes(times.dawn), name: "nautical" },
    { end: minutes(times.sunrise), name: "civil" },
    { end: minutes(times.sunset), name: "daylight" },
    { end: minutes(times.dusk), name: "civil" },
    { end: minutes(times.nauticalDusk), name: "nautical" },
    { end: minutes(times.night), name: "astronomical" },
    { end: 1440, name: "night" },
  ];
  let previous = 0;
  const segments = phases.map((p) => {
    const length = Math.max(0, p.end - previous);
    previous = Math.max(previous, p.end);
    return { ...p, length };
  });
  const current = localDate(now, info.offset),
    pct = (current.getUTCHours() * 60 + current.getUTCMinutes()) / 14.4;
  return (
    <div className="twilight-chart">
      <div className="timeline">
        {segments.map((s, i) => (
          <div
            key={i}
            className={`timeline-segment phase-${s.name}`}
            style={{ width: `${s.length / 14.4}%` }}
          />
        ))}
        {isoDate(now, info.offset) === date && (
          <div className="now-marker" style={{ left: `${pct}%` }} />
        )}
      </div>
      <div className="timeline-axis">
        {["00:00", "06:00", "12:00", "18:00", "24:00"].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="timeline-legend">
        {[
          ["night", "Night"],
          ["astronomical", "Astronomical"],
          ["nautical", "Nautical"],
          ["civil", "Civil"],
          ["daylight", "Daylight"],
        ].map(([key, label]) => (
          <span key={key}>
            <i className={`phase-${key}`} />
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}
