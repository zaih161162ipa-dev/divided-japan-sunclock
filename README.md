# Divided Japan Sunclock

Build a complete, responsive, modern astronomical & time zone web application called "Divided Japan Time" (JWT · JET · DST) inspired by timeanddate.com, using a deep navy blue theme (#0A1128 background, #111C3D elevated cards, subtle borders, crisp white typography, blue accents for Eastern Zone, and coral/red accents for Western Zone) with a Light/Dark mode toggle in the top header.







1. CORE DIVIDED JAPAN TIME ZONE & DST RULES



- Japan is divided into two time zones that remain exactly 1 hour apart year-round:



  - Western Zone: JWT (Japan Western Time, UTC+9 standard / 135°E meridian) & JWST (Japan Western Summer Time, UTC+10). Covers Hokuriku, Chubu/Tokai, Kansai/Kinki, Chugoku & Shikoku, and Kyushu & Okinawa.



  - Eastern Zone: JET (Japan Eastern Time, UTC+10 standard / 150°E meridian) & JEST (Japan Eastern Summer Time, UTC+11). Covers Hokkaido, Eastern Hokkaido & Southern Kurils, Tohoku, Kanto, and Remote Pacific / Izu-Ogasawara Islands.



- DST Schedule: Both zones spring forward +1 hour on the last Sunday of March at 02:00 JWT (03:00 JET) and fall back -1 hour on the last Sunday of October at 02:00 JWT (03:00 JET).







2. HEADER, HERO & LIVE COMPARISON PILL



- Top bar: Clock logo, title "Divided Japan Time", subtitle "JWT · JET · DST", and sun/moon Light/Dark theme toggle button.



- Hero section: Bold title "Two time zones. One country. Summer time included." with a concise paragraph explaining JWT/JET and March–October DST.



- Live Comparison Card (white rounded pill card): Side-by-side live ticking digital clocks comparing Tokyo (JET UTC+10 / JEST UTC+11, blue dot) vs. Osaka (JWT UTC+9 / JWST UTC+10, red dot) with a central "1h" badge and current date.







3. SELECTED LOCATION & DYNAMIC 4-PARAGRAPH CITY/ISLAND PROFILE



- Header label "SELECTED LOCATION", large city/island name (default: Tokyo), region pin, zone badge ("JET / JEST" or "JWT / JWST"), and active offset pill (e.g., "Now JET UTC+10").



- Stacked metric sub-cards:



  - Latitude (decimal degrees + DMS format, e.g., 35.6762° N / 35° 40' 34.3" N)



  - Longitude (decimal degrees + DMS format, e.g., 139.6503° E / 139° 39' 01.1" E)



  - Solar noon longitude offset (exact minutes offset vs. 150°E JET or 135°E JWT meridian, plus exact solar noon time with seconds for the inspected date, e.g., +41.4 min · 12:34:55; note that locations east of 150°E like Minamitorishima will have a negative minute offset occurring before 12:00)



  - "City profile" sub-card: Every single city, town, cape, and island must display a rich 4-paragraph profile matching the exact structure of Tokyo and Hakodate:



    - Paragraph 1: Geographical setting, prefecture/island group, and unique coastal/mountain/island character (e.g., Cape Soya / Soya Misaki as Japan's northernmost point facing Sakhalin across La Pérouse Strait; Minamitorishima east of 150°E; Aogashima's double volcanic caldera; Tsushima in the Korea Strait; etc.).



    - Paragraph 2: Exact latitude and how daylight duration swings between the December winter solstice and June summer solstice.



    - Paragraph 3: Exact longitude difference from its assigned clock meridian (150°E JET or 135°E JWT) and how many minutes before or after 12:00 solar noon occurs under standard time vs. summer time (JEST/JWST).



    - Paragraph 4: Exact June solstice sunrise/sunset times vs. December solstice sunrise/sunset times under the active DST clock schedule (dynamically computed using SunCalc so every location has 100% accurate astronomical figures without truncation).







4. LIVE ANALOG & DIGITAL CLOCK CARD + DST OVERRIDE



- Card titled "Time in [Selected Location]" with region label, zone pill ("Eastern Zone" or "Western Zone"), and season pill ("Standard Time (Winter)" or "Summer Time (DST)").



- Clean circular analog clock face with tick marks, hour numbers 1–12, white hour/minute hands, and red second hand, paired with large bold digital HH:MM:SS readout, full date, and sub-cards for Zone, Offset, and Standard/Summer rules.



- "DST OVERRIDE" segmented control bar with 4 options: "Auto DST", "Force Winter", "Force Summer", and "Compare vs UTC+9" (or UTC+10).







5. COMPLETE JAPAN REGIONS, CITIES, CAPES & ISLANDS SELECTOR



- Search input ("Search Tokyo, Cape Soya, Soya Misaki, Minamitorishima...") supporting searchable aliases (e.g., searching "Cape Soya" or "Soya Misaki" or "宗谷岬", "Minamitorishima" or "Marcus Island", "Ogasawara" or "Chichijima", "Sado" or "Sado Island", "Tsushima" or "Tsushima Island", etc.).



- Grouped pill buttons under two colored banners:



- Blue Banner — Eastern Zone (JET UTC+10 / JEST UTC+11):



  - HOKKAIDO: Sapporo, Asahikawa, Hakodate, Wakkanai, Date, Niseko, Otaru, Okushiri Island, Noboribetsu, Tomakomai, Chitose, Iwamizawa, Bibai, Fukagawa, Biei, Ishikari, Ebetsu, Rumoi, Nayoro, Rishiri Island, Rebun Island, Cape Soya (Soya Misaki / 宗谷岬)



  - EASTERN HOKKAIDO & SOUTHERN KURILS: Kushiro, Obihiro, Kitami, Abashiri, Nemuro, Mombetsu, Kunashiri, Etorofu, Shikotan, Habomai



  - TOHOKU: Sendai, Aomori, Morioka, Akita, Yamagata, Fukushima, Koriyama, Iwaki, Minamisoma, Yonezawa, Shinjo, Sakata, Osaki (Miyagi), Ichinoseki, Kitakami, Kamaishi, Yokote, Noshiro, Odate, Hachinohe, Hirosaki, Mutsu



  - KANTO: Tokyo, Yokohama, Kawasaki, Saitama, Chiba, Sagamihara, Funabashi, Hachioji, Utsunomiya, Mito, Hakone, Kamakura, Takasaki, Nikko



  - REMOTE PACIFIC / IZU-OGASAWARA: Aogashima Town (Aogashima Island), Ogasawara Town (Chichijima, Pacific), Minamitorishima Island (Marcus Island)



- Coral/Red Banner — Western Zone (JWT UTC+9 / JWST UTC+10):



  - HOKURIKU: Kanazawa, Toyama, Fukui, Niigata, Joetsu, Suzu (Noto Peninsula, Ishikawa), Takaoka, Sakai (Fukui), Echizen, Ono (Fukui), Sado (Sado Island)



  - CHUBU / TOKAI: Nagoya, Hamamatsu, Shizuoka, Nagano, Gifu, Toyota, Toyohashi, Okazaki, Tsuruga, Tsu, Suzuka, Kofu, Fuefuki, Yamanashi, Matsumoto



  - KANSAI / KINKI: Osaka, Kyoto, Kobe, Sakai (Osaka), Higashiosaka, Nishinomiya, Amagasaki, Nara, Otsu, Wakayama, Himeji, Toyooka, Akashi



  - CHUGOKU & SHIKOKU: Hiroshima, Okayama, Kurashiki, Matsuyama, Takamatsu, Yamaguchi, Matsue, Tottori, Kure, Fukuyama, Tokushima, Kochi



  - KYUSHU & OKINAWA: Fukuoka, Kitakyushu, Kumamoto, Kagoshima, Naha, Miyazaki, Oita, Nagasaki, Tsushima (Tsushima Island)







6. INTERACTIVE TIME ZONE MAP (LEAFLET / OPENSTREETMAP)



- Legend for Eastern (blue), Western (red), Zone divider (dashed line), and Night side shading, plus "Japan View" and "World View" toggle buttons.



- Dark-themed interactive map plotting all locations with blue/red markers (including remote islands like Minamitorishima, Ogasawara, Aogashima, Tsushima, Okushiri, Rishiri, Rebun, and Cape Soya / Soya Misaki), floating zone labels ("EAST · JET +10 / JEST +11" and "WEST · JWT +9 / JWST +10"), a dashed boundary line separating Eastern and Western Japan, and real-time day/night terminator shadow. Clicking any marker selects that location.







7. MULTI-YEAR & FULL-YEAR ASTRONOMICAL SUMMARY CARD (SUNCALC)



- Title: "Astronomical summary — [Inspected Date]" (defaults to Today, e.g., "Today's astronomical summary").



- Subtitle: "[Location] · [Lat], [Lon] · times in [JET/JEST/JWT/JWST]"



- Interactive Date & Year Picker Bar inside this card:



  - Year selector supporting 1950 to 2100, Month/Day date picker, Prev Day and Next Day buttons, quick-jump preset buttons for the selected year's Spring Equinox, Summer Solstice, Autumn Equinox, and Winter Solstice, plus a "Reset to Today" button.



- Stacked sub-cards dynamically calculated for the selected location, date, and year:



  - Sunrise & sunset (times + azimuth angles & compass directions, e.g., 118.1° ESE)



  - Daylight duration (hours/minutes + diff vs. previous day in red/green)



  - Solar noon (HH:MM + Max altitude angle)



  - Civil twilight (Dawn & Dusk)



  - Nautical twilight (Dawn & Dusk)



  - Astronomical twilight (Ast. dawn & Ast. dusk)



  - 24-hour daylight & twilight horizontal color bar (00:00 to 24:00) with a "Now" marker line and 5-dot legend (Night, Astronomical twilight, Nautical twilight, Civil twilight, Daylight).







8. LIVE COUNTDOWN CARDS & GLOBAL TIME CONVERTER



- Countdown Card 1: "Next DST change: Spring Forward" (or "Fall Back") with exact transition date/rule and 4 live ticking digital boxes (Days, Hrs, Min, Sec).



- Countdown Card 2: "Next Solstice / Equinox" with exact date/local time in the selected location and 4 live ticking boxes (Days, Hrs, Min, Sec).



- Global Time Converter Card:



  - "Time source" segmented toggle ("Live now" vs. "Custom time" date/time picker) and Region filter pills ("All", "Asia-Pacific", "Middle East & Africa", "Europe", "Americas").



  - Stacked comparison cards with day sun / night moon icon, City, Country · UTC Offset, live ticking HH:MM:SS, Date, and hour difference vs. selected Japanese location for: Seoul, Taipei, Jakarta, Singapore, New Delhi, Sydney, Auckland, Honolulu, Dubai, Cairo, Nairobi, London, Paris, Berlin, Stockholm, Moscow, New York, Chicago, Los Angeles, and São Paulo.







9. MULTI-YEAR SUN & DST TIMETABLE (12-MONTH SUMMARY & FULL YEAR 365/366 DAYS)



- Title: "Sun & DST timetable — [Selected Location], [Selected Year]"



- Subtitle: "365 days · DST [Mar DD] → [Oct DD] · times in local [JET/JEST or JWT/JWST]" (366 days for leap years).



- Controls: Prev year (<) button, Year dropdown (1950–2100), Next year (>) button, segmented toggle between "12-Month Summary" (15th of each month) and "Full Year (365 Days)" (every day of the year), plus a CSV export button.



- When "Full Year (365 Days)" is active, display horizontal scrollable month filter pills (All, Jan, Feb, Mar, Apr, May, Jun, Jul, Aug, Sep, Oct, Nov, Dec).



- Horizontally scrollable table with all 10 columns:



  1. Date (with inline amber badges "Spring Forward [Date]" and "Fall Back [Date]" on DST transition rows)



  2. Zone (JET/JWT blue/red badge, JEST/JWST amber badge)



  3. Sunrise



  4. Sunset



  5. Daylight



  6. Daylight Diff (+/-) — net per month in 12-Month view, vs previous day in Full Year view



  7. Solar noon



  8. Civil twilight (HH:MM-HH:MM)



  9. Nautical twilight (HH:MM-HH:MM)



  10. Astronomical twilight (HH:MM-HH:MM)



• Clicking any row in the timetable updates the top "Astronomical summary" card to display that exact date and year.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/53b5a033-8968-46b3-8e8f-b74be415eb69).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
