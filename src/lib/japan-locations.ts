export type Zone = "east" | "west";
export interface Location {
  name: string;
  lat: number;
  lon: number;
  group: string;
  zone: Zone;
  aliases: string[];
  setting: string;
}
interface Group {
  name: string;
  zone: Zone;
  setting: string;
  entries: [string, number, number, string?][];
}
const groups: Group[] = [
  {
    name: "Hokkaido",
    zone: "east",
    setting:
      "Hokkaido, Japan’s northern main island, where volcanic mountain ranges meet broad plains and cool northern seas",
    entries: [
      ["Sapporo", 43.0618, 141.3545],
      ["Asahikawa", 43.7706, 142.365],
      ["Hakodate", 41.7687, 140.7288],
      ["Wakkanai", 45.4157, 141.6731],
      ["Date", 42.4718, 140.8646],
      ["Niseko", 42.8048, 140.6874],
      ["Otaru", 43.1907, 140.9947],
      ["Okushiri Island", 42.1723, 139.5141, "Okushiri"],
      ["Noboribetsu", 42.4128, 141.1067],
      ["Tomakomai", 42.6343, 141.6055],
      ["Chitose", 42.821, 141.651],
      ["Iwamizawa", 43.1961, 141.7759],
      ["Bibai", 43.333, 141.854],
      ["Fukagawa", 43.723, 142.053],
      ["Biei", 43.588, 142.467],
      ["Ishikari", 43.1714, 141.3155],
      ["Ebetsu", 43.1037, 141.536],
      ["Rumoi", 43.945, 141.637],
      ["Nayoro", 44.355, 142.464],
      ["Rishiri Island", 45.1825, 141.2425, "Rishiri"],
      ["Rebun Island", 45.38, 141.015, "Rebun"],
      ["Cape Soya", 45.5228, 141.9366, "Soya Misaki|宗谷岬|Sōya"],
    ],
  },
  {
    name: "Eastern Hokkaido & Southern Kurils",
    zone: "east",
    setting:
      "the northeastern Pacific rim, a region of coastal wetlands, volcanic landscapes and cold maritime currents",
    entries: [
      ["Kushiro", 42.9849, 144.3818],
      ["Obihiro", 42.923, 143.196],
      ["Kitami", 43.803, 143.896],
      ["Abashiri", 44.0206, 144.2735],
      ["Nemuro", 43.3301, 145.5828],
      ["Mombetsu", 44.356, 143.354],
      ["Kunashiri", 44.03, 145.86, "Kunashir"],
      ["Etorofu", 45.02, 147.87, "Iturup"],
      ["Shikotan", 43.8, 146.75],
      ["Habomai", 43.5, 146.15],
    ],
  },
  {
    name: "Tohoku",
    zone: "east",
    setting:
      "Tohoku in northern Honshu, where the Ōu Mountains divide Pacific-facing valleys from the Sea of Japan coast",
    entries: [
      ["Sendai", 38.2682, 140.8694],
      ["Aomori", 40.8222, 140.7474],
      ["Morioka", 39.7019, 141.1545],
      ["Akita", 39.72, 140.1035],
      ["Yamagata", 38.2554, 140.3396],
      ["Fukushima", 37.7608, 140.4747],
      ["Koriyama", 37.4, 140.36],
      ["Iwaki", 37.05, 140.887],
      ["Minamisoma", 37.642, 140.957],
      ["Yonezawa", 37.922, 140.117],
      ["Shinjo", 38.765, 140.302],
      ["Sakata", 38.915, 139.836],
      ["Osaki (Miyagi)", 38.577, 140.956, "Osaki"],
      ["Ichinoseki", 38.934, 141.127],
      ["Kitakami", 39.286, 141.113],
      ["Kamaishi", 39.276, 141.885],
      ["Yokote", 39.313, 140.566],
      ["Noshiro", 40.212, 140.026],
      ["Odate", 40.272, 140.564],
      ["Hachinohe", 40.513, 141.488],
      ["Hirosaki", 40.603, 140.464],
      ["Mutsu", 41.293, 141.183],
    ],
  },
  {
    name: "Kanto",
    zone: "east",
    setting:
      "Kanto in eastern Honshu, a broad Pacific-facing plain framed by mountainous interior landscapes",
    entries: [
      ["Tokyo", 35.6762, 139.6503, "東京"],
      ["Yokohama", 35.4437, 139.638],
      ["Kawasaki", 35.5308, 139.703],
      ["Saitama", 35.8617, 139.6455],
      ["Chiba", 35.6074, 140.1063],
      ["Sagamihara", 35.5714, 139.373],
      ["Funabashi", 35.6947, 139.982],
      ["Hachioji", 35.6663, 139.3158],
      ["Utsunomiya", 36.5551, 139.8828],
      ["Mito", 36.3659, 140.4712],
      ["Hakone", 35.2324, 139.1069],
      ["Kamakura", 35.3192, 139.5467],
      ["Takasaki", 36.3219, 139.0033],
      ["Nikko", 36.7199, 139.6982],
    ],
  },
  {
    name: "Remote Pacific / Izu-Ogasawara",
    zone: "east",
    setting:
      "the remote Pacific islands administered by Tokyo, far south and east of mainland Japan",
    entries: [
      ["Aogashima Town", 32.458, 139.763, "Aogashima|Aogashima Island"],
      ["Ogasawara Town", 27.0944, 142.1917, "Ogasawara|Chichijima|Bonin Islands"],
      ["Minamitorishima Island", 24.2897, 153.9792, "Minamitorishima|Marcus Island|南鳥島"],
    ],
  },
  {
    name: "Hokuriku",
    zone: "west",
    setting:
      "Hokuriku on the Sea of Japan side of central Honshu, with snowy uplands, coastal plains and rugged peninsulas",
    entries: [
      ["Kanazawa", 36.5613, 136.6562],
      ["Toyama", 36.6953, 137.2113],
      ["Fukui", 36.0641, 136.2195],
      ["Niigata", 37.9162, 139.0364],
      ["Joetsu", 37.148, 138.236],
      ["Suzu", 37.436, 137.26, "Noto Peninsula"],
      ["Takaoka", 36.754, 137.026],
      ["Sakai (Fukui)", 36.167, 136.232],
      ["Echizen", 35.903, 136.168],
      ["Ono (Fukui)", 35.98, 136.487],
      ["Sado", 38.018, 138.368, "Sado Island"],
    ],
  },
  {
    name: "Chubu / Tokai",
    zone: "west",
    setting:
      "central Honshu, where the Japanese Alps descend toward the Pacific coast and the industrial plains of Tokai",
    entries: [
      ["Nagoya", 35.1815, 136.9066],
      ["Hamamatsu", 34.7108, 137.7261],
      ["Shizuoka", 34.9756, 138.3828],
      ["Nagano", 36.6485, 138.1942],
      ["Gifu", 35.4233, 136.7607],
      ["Toyota", 35.083, 137.156],
      ["Toyohashi", 34.769, 137.391],
      ["Okazaki", 34.955, 137.174],
      ["Tsuruga", 35.645, 136.055],
      ["Tsu", 34.7186, 136.505],
      ["Suzuka", 34.882, 136.584],
      ["Kofu", 35.662, 138.568],
      ["Fuefuki", 35.647, 138.64],
      ["Yamanashi", 35.693, 138.687],
      ["Matsumoto", 36.238, 137.972],
    ],
  },
  {
    name: "Kansai / Kinki",
    zone: "west",
    setting:
      "Kansai in west-central Honshu, a landscape of historic inland basins, mountain ranges and the shores of Osaka Bay",
    entries: [
      ["Osaka", 34.6937, 135.5023, "大阪"],
      ["Kyoto", 35.0116, 135.7681],
      ["Kobe", 34.6901, 135.1956],
      ["Sakai (Osaka)", 34.573, 135.483],
      ["Higashiosaka", 34.679, 135.6],
      ["Nishinomiya", 34.738, 135.342],
      ["Amagasaki", 34.733, 135.406],
      ["Nara", 34.6851, 135.8048],
      ["Otsu", 35.017, 135.855],
      ["Wakayama", 34.226, 135.168],
      ["Himeji", 34.815, 134.685],
      ["Toyooka", 35.544, 134.82],
      ["Akashi", 34.644, 134.998],
    ],
  },
  {
    name: "Chugoku & Shikoku",
    zone: "west",
    setting:
      "western Honshu and Shikoku around the Seto Inland Sea, a region of sheltered island shores and steep interior mountains",
    entries: [
      ["Hiroshima", 34.3853, 132.4553],
      ["Okayama", 34.6551, 133.9195],
      ["Kurashiki", 34.585, 133.772],
      ["Matsuyama", 33.8392, 132.7656],
      ["Takamatsu", 34.3428, 134.0466],
      ["Yamaguchi", 34.178, 131.473],
      ["Matsue", 35.468, 133.048],
      ["Tottori", 35.501, 134.235],
      ["Kure", 34.249, 132.565],
      ["Fukuyama", 34.485, 133.362],
      ["Tokushima", 34.07, 134.554],
      ["Kochi", 33.5597, 133.5311],
    ],
  },
  {
    name: "Kyushu & Okinawa",
    zone: "west",
    setting:
      "southwestern Japan, where Kyushu’s volcanic uplands meet the warm seas and subtropical islands of the Ryukyu chain",
    entries: [
      ["Fukuoka", 33.5902, 130.4017],
      ["Kitakyushu", 33.883, 130.875],
      ["Kumamoto", 32.8031, 130.7079],
      ["Kagoshima", 31.5966, 130.5571],
      ["Naha", 26.2124, 127.6809],
      ["Miyazaki", 31.9077, 131.4202],
      ["Oita", 33.2396, 131.6093],
      ["Nagasaki", 32.7503, 129.8779],
      ["Tsushima", 34.204, 129.287, "Tsushima Island"],
    ],
  },
];
const settings: Record<string, string> = {
  Tokyo:
    "Tokyo lies on the western shore of Tokyo Bay in Tokyo Metropolis. Its low coastal plain extends toward wooded hills in the west, bringing the capital’s dense urban landscape close to both the Pacific and mountainous interior.",
  Hakodate:
    "Hakodate sits on the southern tip of Hokkaido’s Oshima Peninsula, beside the Tsugaru Strait. Its natural harbor and distinctive Mount Hakodate connect a historic port city with a rugged maritime landscape.",
  "Cape Soya":
    "Cape Soya (Soya Misaki / 宗谷岬) is the northernmost point of Japan’s main inhabited island chain, in Wakkanai, Hokkaido. It faces Sakhalin across La Pérouse Strait, with open grassland and an exposed, windswept coast.",
  "Minamitorishima Island":
    "Minamitorishima, also called Marcus Island, is an isolated coral island administered by Tokyo and Japan’s easternmost territory. At 153.9792° E it lies east of the Eastern Zone’s 150° E clock meridian, surrounded by the open Pacific.",
  "Aogashima Town":
    "Aogashima Town occupies Aogashima Island in Tokyo’s Izu island chain. Steep ocean cliffs surround a remarkable double volcanic caldera, with a small inhabited landscape perched high above the Pacific.",
  "Ogasawara Town":
    "Ogasawara Town’s reference location is Chichijima in Tokyo’s Ogasawara (Bonin) Islands. Subtropical forest, volcanic hills and sheltered Pacific coves define this remote oceanic island group.",
  Tsushima:
    "Tsushima is an island city in Nagasaki Prefecture in the Korea Strait between Kyushu and the Korean Peninsula. Forested mountains, narrow inlets and a deeply indented coastline give it a distinctive maritime character.",
  Sado: "Sado Island lies off Niigata Prefecture in the Sea of Japan. Two mountain ranges enclose the Kuninaka Plain, with rocky shores and a landscape shaped by historic gold mining and farming.",
  "Okushiri Island":
    "Okushiri Island lies west of Hokkaido’s Oshima Peninsula in the Sea of Japan. Forested hills, rocky coastal formations and clear coastal waters characterize this small island community.",
  "Rishiri Island":
    "Rishiri Island rises from the Sea of Japan off northern Hokkaido. The volcanic cone of Mount Rishiri dominates its nearly circular coastline and small fishing settlements.",
  "Rebun Island":
    "Rebun Island lies northwest of Hokkaido in the Sea of Japan. Low coastal hills, dramatic sea cliffs and alpine flowers near sea level distinguish this cool maritime island.",
};
export const locations: Location[] = groups.flatMap((g) =>
  g.entries.map(([name, lat, lon, alias]) => ({
    name,
    lat,
    lon,
    group: g.name,
    zone: g.zone,
    aliases: alias?.split("|") ?? [],
    setting:
      settings[name] ??
      `${name} is situated in ${g.setting}. Its reference coordinates connect the surrounding settlements, regional terrain and seasonal coastal or mountain climate.`,
  })),
);
export const locationGroups = groups.map(({ name, zone }) => ({ name, zone }));
export const tokyo = locations.find((l) => l.name === "Tokyo") ?? (locations[0] as Location);
export const osaka = locations.find((l) => l.name === "Osaka") ?? tokyo;
export function searchLocations(query: string) {
  const q = query.trim().toLocaleLowerCase();
  return locations.filter((l) =>
    [l.name, l.group, ...l.aliases].some((s) => s.toLocaleLowerCase().includes(q)),
  );
}
