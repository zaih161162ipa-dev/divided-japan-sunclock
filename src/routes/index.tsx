import { createFileRoute, ClientOnly } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import {
  Clock3,
  Sun,
  Moon,
  MapPin,
  Navigation,
  Globe2,
  Search,
  ArrowRight,
  BookOpen,
  LocateFixed,
  Compass,
  Radio,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  locations,
  locationGroups,
  tokyo,
  osaka,
  searchLocations,
  type Location,
} from "@/lib/japan-locations";
import {
  clock,
  dateLabel,
  dms,
  isoDate,
  profile,
  solar,
  zoneInfo,
  type Override,
} from "@/lib/japan-time";
import { ClockCard } from "@/components/japan-time/Clock";
import { AstronomyCard } from "@/components/japan-time/Astronomy";
import { Countdowns, Converter } from "@/components/japan-time/Converter";
import { Timetable } from "@/components/japan-time/Timetable";

const TimeMap = lazy(() => import("@/components/japan-time/TimeMap"));
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Divided Japan Time — Live JWT, JET & Daylight" },
      {
        name: "description",
        content:
          "Explore Divided Japan Time: live Eastern and Western clocks, seasonal DST, interactive Japan map, astronomical summaries and a 1950–2100 sun timetable.",
      },
      { property: "og:title", content: "Divided Japan Time — Two time zones. One country." },
      {
        property: "og:description",
        content:
          "Compare JWT and JET, explore Japanese cities and islands, and discover daylight, solar noon and seasonal time.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [location, setLocation] = useState<Location>(tokyo),
    [now, setNow] = useState(new Date("2026-12-12T00:00:00Z")),
    [date, setDate] = useState("2026-12-12"),
    [override, setOverride] = useState<Override>("auto"),
    [query, setQuery] = useState(""),
    [world, setWorld] = useState(false),
    [light, setLight] = useState(false);
  useEffect(() => {
    const current = new Date();
    setNow(current);
    setDate(isoDate(current, zoneInfo("east", current).offset));
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const info = zoneInfo(location.zone, now, override),
    inspected = useMemo(() => solar(location, date, override), [location, date, override]),
    paragraphs = useMemo(() => profile(location, Number(date.slice(0, 4))), [location, date]),
    filtered = useMemo(() => searchLocations(query), [query]);
  const select = (l: Location) => setLocation(l);
  const east = zoneInfo("east", now),
    west = zoneInfo("west", now),
    longitudeOffset = (info.meridian - location.lon) * 4;
  return (
    <div className={`app-shell ${light ? "light" : ""}`}>
      <header className="page-width">
        <div className="topbar">
          <div className="brand">
            <div className="brand-mark">
              <Clock3 className="size-6" />
            </div>
            <div>
              <div className="brand-name">
                Divided Japan Time<span className="text-east">.</span>
              </div>
              <div className="brand-subtitle">JWT · JET · DST</div>
            </div>
          </div>
          <div className="header-right">
            <div className="status">
              <span className="status-dot" />
              LIVE · JAPAN
            </div>
            <Button
              variant="tool"
              title={light ? "Switch to dark mode" : "Switch to light mode"}
              aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
              onClick={() => setLight(!light)}
            >
              {light ? <Moon /> : <Sun />}
              <span>{light ? "Dark" : "Light"}</span>
            </Button>
          </div>
        </div>
      </header>
      <main className="page-width">
        <section className="hero">
          <div>
            <div className="hero-kicker">
              <Globe2 className="size-3.5" />A different perspective on time
            </div>
            <h1>
              Two time zones.
              <br />
              One country.
              <br />
              <span>Summer time included.</span>
            </h1>
            <p>
              Japan, divided into Western (JWT) and Eastern (JET) time.
              <br className="hidden sm:block" /> Always one hour apart, with daylight saving from
              March to October.
            </p>
          </div>
          <div className="live-comparison">
            <div className="comparison-heading">
              <span className="flex items-center gap-1.5">
                <Radio className="size-3" />
                LIVE TIME COMPARISON
              </span>
              <span>ALWAYS 1 HOUR APART</span>
            </div>
            <div className="comparison-body">
              <div>
                <div className="comparison-city">
                  <span className="zone-dot" />
                  Tokyo <ArrowUpRight className="size-3 text-muted-foreground" />
                </div>
                <div className="comparison-time">{clock(now, east.offset, true)}</div>
                <div className="comparison-offset">
                  {east.abbr} · UTC+{east.offset} · Eastern Zone
                </div>
              </div>
              <div className="one-hour">1h</div>
              <div>
                <div className="comparison-city">
                  <span className="zone-dot west" />
                  Osaka <ArrowUpRight className="size-3 text-muted-foreground" />
                </div>
                <div className="comparison-time">{clock(now, west.offset, true)}</div>
                <div className="comparison-offset">
                  {west.abbr} · UTC+{west.offset} · Western Zone
                </div>
              </div>
            </div>
            <div className="comparison-date">
              {dateLabel(now, east.offset)}
              {isoDate(now, east.offset) !== isoDate(now, west.offset)
                ? ` · Osaka: ${dateLabel(now, west.offset, false)}`
                : ""}
            </div>
          </div>
        </section>
        <div className="dashboard">
          <div className="section-grid top">
            <section className="panel">
              <div className="panel-head">
                <div>
                  <div className="eyebrow">Selected location</div>
                  <h2 className="location-name">{location.name}</h2>
                  <div className="location-meta">
                    <MapPin className="size-3" />
                    {location.group}
                    <span className={`badge ${location.zone}`}>
                      {location.zone === "east" ? "JET / JEST" : "JWT / JWST"}
                    </span>
                  </div>
                </div>
                <span className={`badge ${location.zone}`}>
                  Now {info.abbr} UTC+{info.offset}
                </span>
              </div>
              <div className="panel-content">
                <div className="coordinates">
                  <div className="metric">
                    <div className="metric-label">
                      <Navigation />
                      Latitude
                    </div>
                    <div className="metric-value">{location.lat.toFixed(4)}° N</div>
                    <div className="metric-small">{dms(location.lat, "lat")}</div>
                  </div>
                  <div className="metric">
                    <div className="metric-label">
                      <Compass />
                      Longitude
                    </div>
                    <div className="metric-value">{location.lon.toFixed(4)}° E</div>
                    <div className="metric-small">{dms(location.lon, "lon")}</div>
                  </div>
                </div>
                <div className="metric solar-offset">
                  <div>
                    <div className="metric-label">
                      <Sun />
                      Solar noon longitude offset
                    </div>
                    <div className="metric-small">
                      Relative to the {info.meridian}° E standard meridian
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="metric-value">
                      <span className={`text-${location.zone}`}>
                        {longitudeOffset >= 0 ? "+" : ""}
                        {longitudeOffset.toFixed(4)} min
                      </span>{" "}
                      · {clock(inspected.times.solarNoon, inspected.info.offset, true)}
                    </div>
                    <div className="metric-small">
                      Solar noon · {date} · {inspected.info.abbr}
                    </div>
                  </div>
                </div>
                <div className="profile">
                  <div className="profile-heading">
                    <BookOpen />
                    City profile
                  </div>
                  {paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>
            </section>
            <ClockCard location={location} now={now} override={override} onOverride={setOverride} />
          </div>
          <div className="section-grid">
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2 className="panel-heading">
                    <MapPin />
                    Explore Japan
                  </h2>
                  <p className="panel-subtitle">
                    Cities, capes & islands · two distinct time zones
                  </p>
                </div>
                <span className="badge">{locations.length} locations</span>
              </div>
              <div className="panel-content">
                <div className="search-field">
                  <Search />
                  <input
                    aria-label="Search locations"
                    placeholder="Search Tokyo, Cape Soya, Soya Misaki, Minamitorishima…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                <div className="selector-scroll">
                  {filtered.length === 0 ? (
                    <div className="empty-result">No locations found for “{query}”.</div>
                  ) : (
                    (["east", "west"] as const).map((zone) => {
                      const groupLocations = filtered.filter((l) => l.zone === zone);
                      if (!groupLocations.length) return null;
                      return (
                        <div key={zone}>
                          <div className={`zone-banner ${zone}`}>
                            <span className="flex items-center gap-2">
                              <span className={`zone-dot ${zone}`} />
                              {zone === "east" ? "Eastern Zone" : "Western Zone"}
                            </span>
                            <span>
                              {zone === "east"
                                ? "JET UTC+10 / JEST UTC+11"
                                : "JWT UTC+9 / JWST UTC+10"}
                            </span>
                          </div>
                          {locationGroups
                            .filter((g) => g.zone === zone)
                            .map((group) => {
                              const children = groupLocations.filter((l) => l.group === group.name);
                              if (!children.length) return null;
                              return (
                                <div className="location-group" key={group.name}>
                                  <h3 className="group-title">{group.name}</h3>
                                  <div className="location-buttons">
                                    {children.map((l) => (
                                      <Button
                                        key={l.name}
                                        variant={l.name === location.name ? zone : "tool"}
                                        aria-pressed={l.name === location.name}
                                        onClick={() => select(l)}
                                      >
                                        {l.name}
                                        {l.name === location.name && (
                                          <MapPin className="size-2.5" />
                                        )}
                                      </Button>
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                        </div>
                      );
                    })
                  )}
                </div>
                <div className="selector-foot">
                  <span>
                    {query ? `${filtered.length} results` : "From Cape Soya to Minamitorishima"}
                  </span>
                  <span className="flex items-center gap-1">
                    {location.name}
                    <ArrowRight className="size-3" />
                  </span>
                </div>
              </div>
            </section>
            <section className="panel">
              <div className="panel-head">
                <div>
                  <h2 className="panel-heading">
                    <Globe2 />
                    Japan time zone map
                  </h2>
                  <p className="panel-subtitle">Two zones. A shared seasonal rhythm.</p>
                </div>
                <div className="segmented">
                  <Button
                    variant={!world ? "selected" : "ghost"}
                    onClick={() => setWorld(false)}
                    aria-pressed={!world}
                  >
                    <LocateFixed />
                    Japan View
                  </Button>
                  <Button
                    variant={world ? "selected" : "ghost"}
                    onClick={() => setWorld(true)}
                    aria-pressed={world}
                  >
                    World View
                  </Button>
                </div>
              </div>
              <div className="map-wrap">
                <ClientOnly
                  fallback={
                    <div className="map-loading">
                      <Globe2 />
                      Loading Japan map…
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="map-loading">
                        <Globe2 />
                        Loading Japan map…
                      </div>
                    }
                  >
                    <TimeMap
                      selected={location}
                      onSelect={select}
                      world={world}
                      light={light}
                      now={now}
                    />
                  </Suspense>
                </ClientOnly>
              </div>
              <div className="map-legend">
                <span>
                  <i className="zone-dot" />
                  Eastern
                </span>
                <span>
                  <i className="zone-dot west" />
                  Western
                </span>
                <span>
                  <i className="divider-key" />
                  Zone divider
                </span>
                <span>
                  <i className="night-key" />
                  Night side
                </span>
              </div>
            </section>
          </div>
          <div className="astronomy-layout">
            <AstronomyCard
              location={location}
              date={date}
              onDate={setDate}
              now={now}
              override={override}
            />
            <div className="right-stack">
              <Countdowns location={location} now={now} />
              <Converter location={location} now={now} override={override} />
            </div>
          </div>
          <Timetable location={location} date={date} onDate={setDate} override={override} />
        </div>
      </main>
      <footer className="page-width">
        <div className="footer">
          <div>
            <div className="footer-brand">Divided Japan Time · JWT / JET</div>
            <div>A proposed clock system. Japan officially uses JST (UTC+9), without DST.</div>
          </div>
          <div className="sm:text-right">
            Astronomy: SunCalc & Astronomy Engine · Map: OpenFreeMap & OpenStreetMap
            <br />
            Sea-level, clear-horizon estimates · DST boundaries use the named standard-clock
            instants.
          </div>
        </div>
      </footer>
    </div>
  );
}
