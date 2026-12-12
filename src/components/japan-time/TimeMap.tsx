import { useEffect, useRef } from "react";
import L from "leaflet";
import * as maplibregl from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import { maplibreGL } from "@maplibre/maplibre-gl-leaflet";
import { Body, Equator, Observer, SiderealTime } from "astronomy-engine";
import { locations, type Location } from "@/lib/japan-locations";
interface Props {
  selected: Location;
  onSelect: (location: Location) => void;
  world: boolean;
  light: boolean;
  now: Date;
}
export default function TimeMap({ selected, onSelect, world, light, now }: Props) {
  const container = useRef<HTMLDivElement>(null),
    mapRef = useRef<L.Map | null>(null),
    markerRef = useRef(new Map<string, L.Marker>()),
    shadeRef = useRef<L.LayerGroup | null>(null),
    tilesRef = useRef<L.MaplibreGL | null>(null),
    selectRef = useRef(onSelect);
  selectRef.current = onSelect;
  useEffect(() => {
    if (!container.current) return;
    maplibregl.setWorkerUrl(workerUrl);
    const map = L.map(container.current, {
      center: [35, 141],
      zoom: 4.5,
      minZoom: 1,
      maxZoom: 13,
      zoomSnap: 0.25,
      scrollWheelZoom: true,
      attributionControl: true,
    });
    mapRef.current = map;
    map.attributionControl.addAttribution(
      '<a href="https://openfreemap.org/">OpenFreeMap</a> · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
    );
    const style = maplibreGL({
      style: `https://tiles.openfreemap.org/styles/${light ? "positron" : "dark"}`,
      attributionControl: false,
    }).addTo(map);
    tilesRef.current = style;
    for (const location of locations) {
      const marker = L.marker([location.lat, location.lon], {
        icon: L.divIcon({
          className: "",
          html: `<div class="map-marker ${location.zone}"></div>`,
          iconSize: [10, 10],
          iconAnchor: [5, 5],
        }),
        title: location.name,
        keyboard: true,
      })
        .addTo(map)
        .bindTooltip(
          `${location.name} · ${location.zone === "east" ? "JET / JEST" : "JWT / JWST"}`,
          { direction: "top" },
        );
      marker.on("click", () => selectRef.current(location));
      markerRef.current.set(location.name, marker);
    }
    const rootStyle = getComputedStyle(container.current),
      boundary = rootStyle.getPropertyValue("--amber").trim();
    L.polyline(
      [
        [47, 139],
        [42.2, 139],
        [39.1, 139.7],
        [37.3, 139.35],
        [36.2, 138.5],
        [35.45, 138.9],
        [33.5, 138.9],
        [24, 145],
      ],
      { color: boundary, dashArray: "6 7", weight: 2, opacity: 0.8, interactive: false },
    ).addTo(map);
    shadeRef.current = L.layerGroup().addTo(map);
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(container.current);
    return () => {
      observer.disconnect();
      map.remove();
      mapRef.current = null;
      markerRef.current.clear();
    };
  }, []);
  useEffect(() => {
    tilesRef.current
      ?.getMaplibreMap()
      ?.setStyle(`https://tiles.openfreemap.org/styles/${light ? "positron" : "dark"}`);
  }, [light]);
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (world) map.setView([18, 135], 2, { animate: true });
    else
      map.fitBounds(
        [
          [24, 126],
          [46, 155],
        ],
        { padding: [24, 24], animate: true },
      );
  }, [world]);
  useEffect(() => {
    for (const [name, marker] of markerRef.current) {
      const location = locations.find((l) => l.name === name);
      if (!location) continue;
      const active = name === selected.name;
      marker.setIcon(
        L.divIcon({
          className: "",
          html: `<div class="map-marker ${location.zone} ${active ? "selected" : ""}"></div>`,
          iconSize: active ? [16, 16] : [10, 10],
          iconAnchor: active ? [8, 8] : [5, 5],
        }),
      );
      marker.setZIndexOffset(active ? 1000 : 0);
    }
    if (mapRef.current && !mapRef.current.getBounds().contains([selected.lat, selected.lon]))
      mapRef.current.panTo([selected.lat, selected.lon]);
  }, [selected]);
  const minute = Math.floor(now.getTime() / 60000);
  useEffect(() => {
    const shade = shadeRef.current;
    if (!shade || !container.current) return;
    shade.clearLayers();
    const date = new Date(minute * 60000),
      sun = Equator(Body.Sun, date, new Observer(0, 0, 0), true, true),
      dec = (sun.dec * Math.PI) / 180,
      subLon = (sun.ra - SiderealTime(date)) * 15;
    const edge: L.LatLngExpression[] = [];
    for (let lon = -180; lon <= 180; lon += 2) {
      const hour = ((lon - subLon) * Math.PI) / 180;
      const lat = (Math.atan(-Math.cos(hour) / Math.tan(dec)) * 180) / Math.PI;
      edge.push([Math.max(-85, Math.min(85, lat)), lon]);
    }
    const pole = dec < 0 ? 85 : -85;
    const color = getComputedStyle(container.current).getPropertyValue("--map-night").trim();
    for (const shift of [-360, 0, 360]) {
      const pts: L.LatLngExpression[] = [
        [pole, -180 + shift],
        ...edge.map((p) => {
          const a = p as [number, number];
          return [a[0], a[1] + shift] as [number, number];
        }),
        [pole, 180 + shift],
      ];
      L.polygon(pts, {
        stroke: false,
        fillColor: color,
        fillOpacity: 0.32,
        interactive: false,
      }).addTo(shade);
    }
  }, [minute]);
  return (
    <>
      <div ref={container} className="map-container" aria-label="Interactive Japan time zone map" />
      <div className="map-label map-east-label">EAST · JET +10 / JEST +11</div>
      <div className="map-label west map-west-label">WEST · JWT +9 / JWST +10</div>
    </>
  );
}
