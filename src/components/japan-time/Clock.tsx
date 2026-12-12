import { Clock3, Globe2, Info, MapPin, Sun, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Location } from "@/lib/japan-locations";
import { clock, dateLabel, localDate, zoneInfo, type Override } from "@/lib/japan-time";
export function AnalogClock({ date, offset }: { date: Date; offset: number }) {
  const local = localDate(date, offset),
    h = local.getUTCHours() % 12,
    m = local.getUTCMinutes(),
    s = local.getUTCSeconds();
  return (
    <div className="analog">
      <svg
        viewBox="0 0 200 200"
        role="img"
        aria-label={`Analog clock ${clock(date, offset, true)}`}
      >
        {Array.from({ length: 60 }, (_, i) => (
          <line
            key={i}
            x1="100"
            y1={i % 5 === 0 ? "10" : "12"}
            x2="100"
            y2={i % 5 === 0 ? "18" : "15"}
            transform={`rotate(${i * 6} 100 100)`}
            className={`clock-tick ${i % 5 === 0 ? "major" : ""}`}
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => {
          const n = i + 1,
            a = (n * Math.PI) / 6;
          return (
            <text
              key={n}
              x={100 + 68 * Math.sin(a)}
              y={104 - 68 * Math.cos(a)}
              textAnchor="middle"
              className="clock-number"
            >
              {n}
            </text>
          );
        })}
        <text x="100" y="130" textAnchor="middle" className="clock-logo">
          DIVIDED JAPAN
        </text>
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="59"
          transform={`rotate(${h * 30 + m * 0.5} 100 100)`}
          className="hour-hand"
        />
        <line
          x1="100"
          y1="100"
          x2="100"
          y2="37"
          transform={`rotate(${m * 6 + s * 0.1} 100 100)`}
          className="minute-hand"
        />
        <line
          x1="100"
          y1="116"
          x2="100"
          y2="29"
          transform={`rotate(${s * 6} 100 100)`}
          className="second-hand"
        />
        <circle cx="100" cy="100" r="4" className="clock-center" />
      </svg>
    </div>
  );
}
export function ClockCard({
  location,
  now,
  override,
  onOverride,
}: {
  location: Location;
  now: Date;
  override: Override;
  onOverride: (value: Override) => void;
}) {
  const info = zoneInfo(location.zone, now, override),
    time = clock(now, info.offset, true);
  return (
    <section className="panel clock-panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-heading">
            <Clock3 />
            Time in {location.name}
          </h2>
          <p className="panel-subtitle">
            <MapPin className="inline size-3 mr-1" />
            {location.group}
          </p>
        </div>
        <span className={`badge ${location.zone}`}>
          {location.zone === "east" ? "Eastern" : "Western"} Zone
        </span>
      </div>
      <div className="panel-content">
        <div className="flex justify-center">
          <span className={`badge ${info.summer ? "amber" : location.zone}`}>
            {info.summer ? <Sun className="size-3" /> : <Snowflake className="size-3" />}
            {info.summer ? "Summer Time (DST)" : "Standard Time (Winter)"}
          </span>
        </div>
        <div className="clock-main">
          <AnalogClock date={now} offset={info.offset} />
          <div>
            <div className="digital-time">
              {time.slice(0, 5)}
              <span className="digital-seconds">:{time.slice(6)}</span>
            </div>
            <div className="clock-date">{dateLabel(now, info.offset)}</div>
            <div className="clock-zone">
              <span className={`zone-dot ${location.zone}`} />
              {info.abbr} · UTC+{info.offset}
            </div>
          </div>
        </div>
        <div className="clock-stats">
          <div className="metric">
            <div className="metric-label">Zone</div>
            <div className={`metric-value text-${location.zone}`}>{info.abbr}</div>
          </div>
          <div className="metric">
            <div className="metric-label">UTC offset</div>
            <div className="metric-value">+{String(info.offset).padStart(2, "0")}:00</div>
          </div>
          <div className="metric">
            <div className="metric-label">Standard / Summer</div>
            <div className="metric-value">
              UTC+{info.standard} / UTC+{info.standard + 1}
            </div>
          </div>
        </div>
        <div className="dst-control">
          <div className="eyebrow">DST Override</div>
          <div className="segmented">
            {(
              [
                ["auto", "Auto DST"],
                ["winter", "Force Winter"],
                ["summer", "Force Summer"],
                ["compare", `Compare vs UTC+${info.standard}`],
              ] as const
            ).map(([key, label]) => (
              <Button
                key={key}
                variant={override === key ? "selected" : "ghost"}
                aria-pressed={override === key}
                onClick={() => onOverride(key)}
              >
                {label}
              </Button>
            ))}
          </div>
          <div className="clock-note">
            <Info />
            {override === "compare"
              ? `Standard clock: ${clock(now, info.standard, true)} · Current seasonal clock is ${info.offset - info.standard}h ahead.`
              : override === "auto"
                ? "Automatic summer time · Last Sunday in March → last Sunday in October."
                : `Manual override active · ${override === "summer" ? "Summer" : "Winter"} clock applied to this location.`}
          </div>
        </div>
        <div className="clock-note">
          <Globe2 />
          150° E Eastern meridian · 135° E Western meridian
        </div>
      </div>
    </section>
  );
}
