import { useState } from "react";
import { ArrowRightLeft, Sun, Moon, Timer, CalendarDays, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Location } from "@/lib/japan-locations";
import {
  clock,
  countdown,
  dateLabel,
  globalCities,
  isoDate,
  nextDST,
  nextSeason,
  worldTime,
  zoneInfo,
  type Override,
} from "@/lib/japan-time";
export function Countdowns({ location, now }: { location: Location; now: Date }) {
  const dst = nextDST(now),
    season = nextSeason(now);
  return (
    <>
      {[
        {
          title: `Next DST change: ${dst.name}`,
          date: dst.date,
          icon: "dst",
          sub: `${dateLabel(dst.date, 9, false)} · 02:00 JWT / 03:00 JET`,
          foot:
            dst.name === "Spring Forward"
              ? "Both zones advance by 1 hour"
              : "Both zones move back by 1 hour",
        },
        ...(season
          ? [
              {
                title: `Next ${season.name}`,
                date: season.date,
                icon: "season",
                sub: `${dateLabel(season.date, zoneInfo(location.zone, season.date).offset, false)} · ${clock(season.date, zoneInfo(location.zone, season.date).offset, true)} ${zoneInfo(location.zone, season.date).abbr}`,
                foot: `Astronomical event · ${location.name} local time`,
              },
            ]
          : []),
      ].map((item) => (
        <section className="panel countdown-card" key={item.title}>
          <div className="panel-head">
            <div>
              <h2 className="panel-heading">
                {item.icon === "dst" ? <Timer /> : <Sun />}
                {item.title}
              </h2>
              <p className="panel-subtitle">{item.sub}</p>
            </div>
          </div>
          <div className="panel-content">
            <div className="countdown-boxes">
              {countdown(item.date, now).map((n, i) => (
                <div key={i} className="countdown-box">
                  <div className="countdown-value">{String(n).padStart(2, "0")}</div>
                  <div className="countdown-unit">{["DAYS", "HRS", "MIN", "SEC"][i]}</div>
                </div>
              ))}
            </div>
            <div className="countdown-foot">
              <ArrowUpRight />
              {item.foot}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
export function Converter({
  location,
  now,
  override,
}: {
  location: Location;
  now: Date;
  override: Override;
}) {
  const [source, setSource] = useState<"live" | "custom">("live"),
    [region, setRegion] = useState("All"),
    [custom, setCustom] = useState("");
  const info = zoneInfo(location.zone, now, override);
  let instant = now;
  if (source === "custom" && custom) {
    const base = new Date(`${custom}:00Z`);
    if (Number.isFinite(base.getTime()))
      instant = new Date(base.getTime() - zoneInfo(location.zone, base, override).offset * 3600000);
  }
  const selectedOffset = zoneInfo(location.zone, instant, override).offset;
  return (
    <section className="panel global-panel">
      <div className="panel-head">
        <div>
          <h2 className="panel-heading">
            <ArrowRightLeft />
            Global time converter
          </h2>
          <p className="panel-subtitle">Around the world, relative to {location.name}</p>
        </div>
      </div>
      <div className="panel-content">
        <div className="eyebrow mb-2">Time source</div>
        <div className="segmented">
          <Button
            variant={source === "live" ? "selected" : "ghost"}
            aria-pressed={source === "live"}
            onClick={() => setSource("live")}
          >
            <span className="status-dot" />
            Live now
          </Button>
          <Button
            variant={source === "custom" ? "selected" : "ghost"}
            aria-pressed={source === "custom"}
            onClick={() => {
              if (!custom) setCustom(`${isoDate(now, info.offset)}T${clock(now, info.offset)}`);
              setSource("custom");
            }}
          >
            <CalendarDays />
            Custom time
          </Button>
        </div>
        {source === "custom" && (
          <>
            <input
              className="custom-time"
              type="datetime-local"
              aria-label="Custom time in selected Japan location"
              min="1950-01-01T00:00"
              max="2100-12-31T23:59"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
            />
            <p className="panel-subtitle">
              {location.name} · {zoneInfo(location.zone, instant, override).abbr} local time
            </p>
          </>
        )}
        <div className="global-filters">
          {["All", "Asia-Pacific", "Middle East & Africa", "Europe", "Americas"].map((r) => (
            <Button
              key={r}
              variant={region === r ? "selected" : "ghost"}
              onClick={() => setRegion(r)}
            >
              {r}
            </Button>
          ))}
        </div>
        <div className="global-list">
          {globalCities
            .filter((c) => region === "All" || c.region === region)
            .map((city) => {
              const time = worldTime(instant, city.tz),
                diff = time.offset - selectedOffset;
              return (
                <div className="global-city" key={city.name}>
                  <div className="global-city-left">
                    {time.daytime ? <Sun /> : <Moon className="text-muted-foreground" />}
                    <div>
                      <div className="global-city-name">{city.name}</div>
                      <div className="global-city-detail">
                        {city.country} · UTC{time.offset >= 0 ? "+" : ""}
                        {time.offset}
                      </div>
                    </div>
                  </div>
                  <div className="global-clock">
                    <strong>{time.time}</strong>
                    <small>
                      {diff > 0 ? "+" : ""}
                      {diff}h
                    </small>
                    <p>{time.date}</p>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </section>
  );
}
