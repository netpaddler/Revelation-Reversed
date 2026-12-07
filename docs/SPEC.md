# Revelation Reversed: App Spec, Revision 4

December 6, 2026. Supersedes Revision 3 (Notion, Faith & Formation).

## 1. Vision

Revelation Reversed is a Reformed, story-first Bible study app for Android. It tells a book of the Bible as a picture-driven story, then leads the reader down into the text itself. It starts with Revelation.

The name has two halves. "Revelation" means God's revelation across all of Scripture, not only the last book, so the name holds as other books are added. "Reversed" means the funnel runs the other way from most Bible apps. They lead with chapter and verse and offer commentary on a tap. This app leads with the story, and every step deeper brings the reader closer to the text:

1. **Story.** Full-screen illustrated scenes, scrolled one at a time.
2. **Lenses.** Who, where, when, and how the scene connects to the rest of Scripture.
3. **Scripture.** The verses themselves, in the King James Version. This is the goal of every scene.
4. **Exegesis.** The Reformed commentators and the Westminster Standards on those verses.

The app is for one reader first: Pete, studying Revelation chapter by chapter. It is built to be sold later to anyone who wants to go deep in a book rather than fast.

## 2. Rules

Every feature and every piece of content must pass these.

**2.1 The story is home base.** Lenses, Scripture, commentary, and graph views open as overlays on the story. They never replace it. The scene stays loaded underneath, and one tap or a swipe down returns the reader to the exact scene and scroll position they left. No deep dive is ever more than one level from the story, and none is a dead end.

**2.2 Nothing beyond the text.** Every narration line, image, tappable object, and graph edge is tied to specific verses and a named source. Symbolic imagery is labeled as symbolic. No art reads as a prediction of current events. Pete reviews and approves every AI-drafted line, image, and edge before a chapter goes live.

**2.3 The KJV is the text.** Scripture is shown in the KJV. Narration may use modern English, but every label, tappable object name, and highlighted word follows the KJV wording, because highlights must match the text on screen. The lampstands are "candlesticks," the bronze is "fine brass," the keys are "the keys of hell and of death," and the city is "Pergamos."

**2.4 Christ in the art.** Christ may be drawn as a figure, shown through symbols, or both, whichever serves the scene best. No rule favors one over the other. Where he appears as a figure, one character design carries across chapters so readers recognize him.

**2.5 Disputed passages are labeled, not settled.** The app follows the same rule as Scarlet Thread. Where faithful Reformed readers differ, the scene labels the reading "Interpretation," describes the main Reformed views, and does not choose. Revelation 20 is the main case. The book's structure is presented through the recapitulation reading of Durham and Hendriksen (the visions retell the same age from different angles), labeled as an interpretation.

**2.6 Sources are real and checked.** Never invent a citation, quote, date, or connection. Cite a work only for what it says, at the place it says it. A claim with no checked source is softened to what Scripture states or left out. Copyrighted works (Godfrey, Hendriksen, Beale, Johnson) may shape structure and be cited, but are not quoted at length.

## 3. Scope: one book at a time

- The app addresses one book at a time. Revelation is the first and only book until it is finished.
- Within the book, content is built one chapter at a time, as Pete reaches and studies that chapter. The next chapter is the only content in scope.
- The data model is book-aware from the first line of code (book, then chapter, then scene), so a second book adds content, not a rewrite.
- Version 1 for the store is Revelation complete: all 22 chapters built and approved.
- After Revelation, the next book is most likely one Revelation draws on heavily: Daniel, Ezekiel, or Isaiah. No book is promised before it is ready.

## 4. Reader experience

### 4.1 The story feed

- Full-screen vertical scene cards with one snap per swipe. A chapter takes a few minutes to scroll.
- Each card has one illustration with subtle motion, two or three sentences of narration, an optional audio narration, and its verse range in small type (for example, Revelation 1:12 to 16).
- Scenes follow the book's own order and structure.
- A thin progress rail shows the reader's place in the chapter (scene 4 of 6) and which scenes have had their Scripture read.

### 4.2 Tappable objects

- Objects in the art are tappable: the candlesticks, the stars, the sword, the keys, John, the throne. Each maps to a node in the graph (section 5.2), so art and graph stay in sync.
- Tappables pulse softly once the first time a scene appears. A "show tappables" toggle outlines them all. No icons clutter the art.
- A tap opens a preview card: the object's KJV name, one line on what it means in Revelation, and its strongest connections (the candlesticks to Zechariah 4 and Exodus 25).

### 4.3 The lens bar

Four icons sit on every card, with the Scripture button beside them and always the most prominent.

- **People.** A card for each person or being in the scene. Cards accumulate across chapters and list every scene where the person appears.
- **Places.** A map for real places (Patmos, the seven churches) and a gallery for symbolic ones (the throne room, Babylon, the New Jerusalem).
- **Time.** Two tracks. One is John's day, about AD 95 under Domitian, with the pre-AD 70 date shown as the minority view. The other shows where the scene sits in the book's structure.
- **Graph.** The scene at the center, with its connected people, places, events, symbols, and passages around it. List view by default on the phone, network view on demand.

### 4.4 Scripture and exegesis

- One tap opens the full KJV passage with the scene's verses highlighted. The reader can keep reading through the chapter.
- Under the Scripture, tabs hold the sources that actually treat the book. For Revelation:
  - James Durham, *A Commentary upon the Book of the Revelation* (1658).
  - Matthew Henry's Commentary. Henry died in 1714 before reaching Revelation. That portion was completed from his notes by William Tong, and the tab says so.
  - Matthew Poole, *Annotations upon the Holy Bible*. Poole died in 1679 before reaching Revelation, and the annotations were finished by others. The tab says so.
  - The Westminster Standards, wherever the Confession or Catechisms cite the verse.
- Calvin and Hodge wrote no commentary on Revelation. They appear only as a note where the Institutes or Hodge's Systematic Theology cite a specific verse.
- Each tab leads with a plain-language summary. The original text is one tap behind it.

### 4.5 Curiosity trails

Tap a person, place, or symbol (a candlestick, the Lamb, a star, Babylon) to walk it across the scenes built so far and back into the Old Testament along the graph. A breadcrumb shows the path (Rev 1:13, then Daniel 7:13, then Matthew 26:64). A persistent "Back to the story" button returns to the exact scene the trail started from. This is the only name for that control.

### 4.6 Progress and notes

- Each scene can be marked "story seen" and "Scripture read." The chapter map shows what has been read, not just scrolled.
- Notes and questions are saved per scene and per chapter. They feed the review before the next chapter is built.
- Pause anywhere and resume where you left off.
- Version 1 stores everything on the device. There are no accounts. Notes can be exported to a file. Sync across devices comes when the app reaches a second device (section 9).

## 5. Content and graph model

### 5.1 Packages

Content lives in versioned packages, separate from code.

- **Book package:** title, structure, timeline entries, commentator set, cast and art notes.
- **Chapter package:** scenes in order. Each scene has a verse range, narration, image and audio references, tappable regions (each with a graph node id), and lens entries.
- **Shared data:** the graph, KJV text, commentary text, Westminster Standards, timeline, and sources.

Adding a chapter means adding a package. Adding a book means adding a book package and its chapters.

### 5.2 The graph, reused from Scarlet Thread

Scarlet Thread (`netpaddler/Scarlett-thread`) already holds a Revelation map and the books Revelation draws on: Isaiah, Ezekiel, Deuteronomy, 1 and 2 Kings, and Advent. This app uses that graph as its backbone instead of building a second one.

What is reused as-is:

- **Schema.** Nodes (`id`, `label`, `type`, `refs`, `summary`) and edges (`from`, `to`, `type`, `confidence`, `refs`, `note`).
- **Confidence flags.** `explicit` (a direct textual connection, drawn solid) and `typology` (interpretive, drawn dashed).
- **Edge types.** Including `ot_echo`, which suits Revelation because it never cites the Old Testament with "it is written," and the cross-book link types `quotation`, `fulfillment`, `allusion`, `typology`, and `same_passage`.
- **Node ids.** `rv_christ`, `rvo_daniel7`, `rvo_ezekiel1`, `rvo_zechariah4`, and the rest. A node is the same thing in both projects.
- **Timeline.** The `timeline.json` entries and rules, including Revelation dated about AD 95 with the earlier date shown beside it.
- **Sources.** The `sources.json` works list and citation format (`work`, `at`, `says`).
- **Rules.** The citation, timeline, and disputed-passage rules in the Scarlet Thread README.

What this app adds:

- **Scene nodes.** Scarlet Thread's Revelation nodes are coarse (`rv_christ` covers all of chapter 1). This app adds finer scene nodes, each linked to its parent Scarlet Thread node, plus passage-level edges.
- **Object nodes.** Each tappable object is a node or maps to one.

What must change on the way in:

- **Scripture quotes.** Scarlet Thread quotes the ESV. Every quote this app ships is replaced with the KJV wording.
- **Westminster text.** Scarlet Thread uses the OPC modern-spelling text. A paid app uses a public domain text of the Standards, or the OPC's terms are confirmed first.

New scene nodes and edges flow back into Scarlet Thread, so each chapter Pete studies enriches both projects. Gaps (place coordinates, minor people) are filled from Theographic's open Bible data, mapped onto Scarlet Thread ids.

## 6. Design

The feel is reverent, cinematic, and calm, like a dark chapel with good light. These are starting values, tuned on the S24 Ultra.

- **Light and dark.** The app follows the phone's setting. A choice in Settings can force Light or Dark. Story scenes stay dark in both modes, like a theater. Light mode applies to the reading surfaces: Scripture, commentary, notes, lenses, and settings.
- **Color, dark.** Background warm black `#0E0D0B`. Text parchment `#EDE6D6`. Secondary text `#A89F8C`. Gold `#C9A24A` for the Scripture button, verse numbers, and tappable glow. Scarlet `#B8403A` for graph lines and the thread motif.
- **Color, light.** Background warm paper `#F6F1E7`. Text ink `#1F1B16`. Secondary text `#5C5447`. Gold `#7A5C14`. Scarlet `#8E1B1B`, the color Scarlet Thread uses.
- **Contrast.** All text meets WCAG AA on its background, and graph lines meet 3:1. That is why dark mode uses a brighter scarlet: `#8E1B1B` is only 2.15:1 on the dark background.
- **Type.** Source Serif 4 for narration and Scripture, shared with Scarlet Thread under the SIL Open Font License. Narration 22 on 32. Scripture 19 on 30 with verse numbers small and gold. Interface in the system sans (Roboto on Android) at 15.
- **Art.** One illustrated style for the whole book, painterly or stained-glass inspired, never photorealistic. Recurring figures (John, the elders, the angels) keep one design across chapters. Masters are made at 1440 by 3120 for the S24 Ultra's screen and shipped as WebP.
- **Motion.** Scene snap about 280 milliseconds, ease-out. Parallax drift no more than 24 pixels. Tappable pulse once, about 2 seconds. Overlays slide up from the bottom and dismiss with a swipe down. A reduce-motion setting turns all of it off.
- **Feel on the device.** Scrolling holds 120 frames a second on the S24 Ultra. Images and audio preload one scene ahead. Tap targets are at least 48 by 48 dp.

## 7. Milestone 1: Revelation 1

### 7.1 Scenes

1. **The blessing (1:1 to 3).** The revelation passes from God to Christ to the angel to John to the churches. "Blessed is he that readeth, and they that hear the words of this prophecy." Image: a scroll passed down a chain of light.
2. **Grace from the Triune God (1:4 to 8).** Grace from him "which is, and which was, and which is to come," from the seven Spirits before his throne, and from Jesus Christ "the faithful witness." "Behold, he cometh with clouds." "I am Alpha and Omega." Image: clouds breaking open over seven cities.
3. **John on Patmos (1:9 to 11).** John, "your brother, and companion in tribulation," is on Patmos "for the word of God." "I was in the Spirit on the Lord's day, and heard behind me a great voice, as of a trumpet." Image: a lone figure on a rocky island at dawn.
4. **One like unto the Son of man (1:12 to 16).** Seven golden candlesticks. Hair "white like wool," eyes "as a flame of fire," feet "like unto fine brass," a voice "as the sound of many waters," seven stars, a "sharp twoedged sword," a countenance "as the sun shineth in his strength." Image: the radiant Son of man in the midst of the candlesticks, the seven stars in his right hand.
5. **"Fear not" (1:17 to 18).** John falls "as dead." "Fear not; I am the first and the last: I am he that liveth, and was dead; and, behold, I am alive for evermore, Amen; and have the keys of hell and of death." Image: Christ's right hand laid on the fallen John, the keys in view.
6. **The mystery explained (1:19 to 20).** "The seven stars are the angels of the seven churches: and the seven candlesticks which thou sawest are the seven churches." Image: stars and candlesticks resolving into a map of the seven cities.

### 7.2 Lenses

- **People:** Christ, John, the seven Spirits, the angels of the churches.
- **Places:** Patmos, Ephesus, Smyrna, Pergamos, Thyatira, Sardis, Philadelphia, Laodicea.
- **Time:** about AD 95 under Domitian. In the book's structure, the prologue and opening vision.

### 7.3 Seed graph

Built on Scarlet Thread's `rv_christ`, `rvo_daniel7`, `rvo_ezekiel1`, and `rvo_zechariah4`.

- Scene 2 connects to Daniel 7:13, Zechariah 12:10, and Matthew 24:30 (coming with clouds), and Exodus 3:14 (I AM).
- Scene 3 connects to Exodus 19:16 to 19 (the trumpet at Sinai).
- Scene 4 connects to Daniel 7:9 to 14 and 10:5 to 6 (white hair, eyes of fire), Ezekiel 1:24 and 43:2 (voice of many waters), Zechariah 4 (the candlestick), Isaiah 49:2 (sword from the mouth), and Matthew 17:2 (face as the sun).
- Scene 5 connects to Isaiah 44:6 and 48:12 (the first and the last), Daniel 10:9 to 12 (falling, then "fear not"), and the resurrection accounts.

### 7.4 Exegesis

Durham, Henry (Tong), and Poole on each scene's verses. Westminster: Confession 21.7 cites 1:10 on the Lord's day. Larger Catechism 156 cites 1:3 on reading the Word. Both are checked against a proof-text edition before shipping.

### 7.5 Done when

- Pete scrolls all six scenes on the S24 Ultra in a few minutes, at full frame rate.
- Every scene opens its tappables, lenses, Scripture, and commentary, and "Back to the story" always returns to the same spot.
- Progress and notes survive closing the app and restarting the phone.
- Pete has approved every narration line, image, tappable, and edge.

## 8. The build loop

Every chapter runs the same loop:

1. Pete studies the chapter.
2. Scenes, lenses, tappables, and edges are drafted from the text and the sources.
3. Pete reviews and corrects them.
4. The chapter ships to Pete's phone as an over-the-air update.
5. A short review: what worked, what felt thin, what he wished he could tap. The template is updated before the next chapter starts.

Planned order after chapter 1: chapter 2 (Ephesus, Smyrna, Pergamos, Thyatira), chapter 3 (Sardis, Philadelphia, Laodicea), then the throne room of chapters 4 and 5, and on through chapter 22. Pete's pace sets the build pace. There is no fixed schedule.

When a later book ships, earlier books gain connections. Revelation 1's scene 4 links to Daniel 7's scene once Daniel is built, not just to the bare passage.

## 9. Platform and tech

- **Devices, in order:** Android first (Samsung Galaxy S24 Ultra), then iPhone, then Mac.
- **App:** React Native with Expo and TypeScript. One codebase reaches Android now and iOS and web later. Vertical paging with a native pager, animation with Reanimated, images with expo-image.
- **Storage:** content packages ship inside the app and are updated over the air between store releases. Progress and notes live in on-device SQLite. No server is needed for version 1.
- **Graph view:** list view is native. The network view reuses Scarlet Thread's Cytoscape and dagre setup inside a WebView.
- **Audio:** ElevenLabs narration per scene and per chapter.
- **Sync, later:** when iPhone or Mac arrive, add sign-in and sync (Cloudflare D1 behind a Worker, the same stack Scarlet Thread uses).
- **Build process:** headless Claude jobs on Pete's MacBook, one chapter at a time.

## 10. Business and licensing

- **Model:** free download, full app unlocked for a trial period from first launch, then a one-time in-app purchase unlocks it for good. No subscriptions, no ads. Google Play trials only cover subscriptions, so the app tracks the trial itself. Progress and notes carry over after purchase. An expired reader can still open the app and see their progress, with a quiet prompt to unlock.
- **Store:** Google Play first, under an organization developer account for Tocque Media, the DBA of Pete's LLC. Apple later on the same model.
- **Discovery:** store search and featuring, Google Play ads aimed at Bible study readers, and a push with each new book.
- **Licensing:**
  - The KJV is public domain in the United States. In the United Kingdom it is under Crown patent, so check the terms before listing there.
  - Durham, Henry, Poole, Calvin, and Hodge are public domain.
  - The Westminster Standards are public domain. A particular modern edition may not be (section 5.2).
  - The ESV needs a Crossway commercial license, which Crossway grants only to organizations. It is a possible later upgrade, with the license held by the LLC.
  - Scene art and ElevenLabs narration need commercial-use rights.

## 11. Open questions

1. Art style and Christ's character design. Pete picks from a few chapter 1 test images.
2. Christ in Old Testament books. Whether to draw appearances such as the Angel of the LORD or the fourth man in the fire as Christ, since the text does not name him there (rule 2.5). Settle before the second book.
3. Godfrey. Name the exact work the structure leans on.
4. Price and trial length (30 or 60 days).
5. Future books. Included in the one-time license, or sold separately.
6. ESV. Whether and when the LLC applies for a Crossway commercial license.
