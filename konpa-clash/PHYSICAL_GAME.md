# Konpa Clash — Physical Board Game Cards

> Card types captured from Sassia's ChatGPT mockup. Use these as the
> four deck archetypes when the board game goes to card design /
> manufacturing. Save this as the single source of truth so the design,
> the manufacturer brief, and the app's "Konpa Battle" module all stay
> consistent.

## The 4 card types

### 🃏 THE KNOWLEDGE CARD
> Answer questions about groups, singers, albums and music history.

**App equivalent:** the current trivia questions (the 202 we have).
**Physical:** standard trivia card — question on front, answer on back.
Ship with 100 of these per deck.

---

### 🎵 NAME THAT SONG
> Recognise a song using an authorised audio clip or clues.

**App equivalent:** future "Guess the Haitian Song" game module (deferred
in the digital spec because it needs licensed audio).
**Physical:** QR code on the card that links to an authorised preview
(Spotify/YouTube) + text clues as backup. Lyric clue is the fallback for
cards used off-grid at a bal. 50 of these per deck.

**Licensing path:** partner with labels or use artist-approved snippets.
YouTube/Spotify previews don't need direct licensing but the QR path needs
to be working at launch.

---

### ⚔️ THE CLASH CARD
> Challenge another player to name five songs by a particular group.

**App equivalent:** the digital "Konpa Battle" opinion mode (future
module). Live rounds where one player calls out five songs by a named
group and the rest verify.
**Physical:** card names a group (e.g., "Tabou Combo", "Carimi", "Djakout
Mizik"). Player has 30s to shout five songs. The table confirms.
25 of these per deck.

**List of group names to seed the first 25 Clash cards:**
Tabou Combo, Carimi, T-Vice, Nu-Look, Djakout Mizik, Djakout #1, Klass,
Magnum Band, System Band, Les Frères Déjean, Les Shleu-Shleu, Boukman
Eksperyans, Harmonik, Kaï, Vayb, dISIP, Scorpio, D.P. Express, Volo Volo,
Skah-Shah, Mizik Mizik, Zin, King Posse, Orchestre Septentrional,
Jazz des Jeunes.

---

### 👑 THE LEGEND CARD
> Special questions about iconic groups, artists and historic moments.

**App equivalent:** premium tier of trivia questions — "Difisil" and
"Fondatè" categories in the current pool.
**Physical:** harder questions, usually worth 2× or 3× the Knowledge
Card points. Gold or metallic finish to signal the premium feel.
25 of these per deck.

**Examples to seed:**
- The 1-1 soccer match that ended the Nemours vs Sicot rivalry
- Dadou Pasquet leaving Tabou Combo in 1976 to form Magnum Band
- Boukman Eksperyans's Grammy nomination for Vodou Adjae
- Carimi founded July 20, 2001 in New York City
- Sweet Micky becoming President in 2011

---

## Deck composition (first production run suggestion)

| Card type | Count | % of deck |
|---|---:|---:|
| Knowledge | 100 | 50% |
| Name That Song | 50 | 25% |
| Clash | 25 | 12.5% |
| Legend | 25 | 12.5% |
| **Total** | **200** | 100% |

---

## Card design notes

**Visual system** (matches the digital game):
- Aged parchment background (`#E8DCBC`)
- Antique champagne gold accents (`#A07842`)
- Wine-burgundy highlights (`#7D2030`)
- Deep midnight for text (`#0A0E1F`)
- `konpa` wordmark in Playball script on each card back
- Tanbou + vèvè mark in the center-top of each card back

**Format:** standard trivia card size, 2.5" × 3.5" or 63mm × 88mm,
rounded corners, 310gsm card stock, linen finish.

**Trilingual:** card text in **Kreyòl / Français / English** per deck
(same trilingual approach as the app). Options:
1. One trilingual card per question (3 lines per card)
2. Three separate decks — KW deck, FR deck, EN deck
3. One multilingual deck with a QR to the translation

The app is already trilingual via the i18n layer, so Option 1 is cheapest
to reconcile with the digital version.

---

## Connecting the physical game to the digital game

Each physical card could carry a **QR code** that opens the same question
in the app. Benefits:
- Players who miss a card at a bal can replay it digitally later
- Analytics on which cards get flagged / disputed → pool improvement
- Marketing funnel: physical deck → app downloads → leaderboard

---

## When the time comes

To go to manufacturing, you'll need:
- Final card text for all 200 (we already have 202 in the app)
- Audio clip library for Name That Song (licensing)
- Group names + Clash card copy
- Legend card copy with sources
- Box design + rulebook
- MOQ (minimum order quantity) from a card printer — usually 500-1000 decks
- Fulfillment plan (direct-to-consumer via Shopify? retail via partners?)

A sensible path: **do the app launch first**, then use the digital game's
proven question bank + verified corrections as the physical deck's
content. Saves verification work twice.
