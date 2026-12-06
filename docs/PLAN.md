# Revelation Reversed: Build Plan

December 6, 2026. Built from [SPEC.md](SPEC.md), Revision 4.

The plan runs in six phases. Phases 1 to 5 produce milestone 1, Revelation chapter 1 on Pete's S24 Ultra. Phase 6 is the loop for chapters 2 to 22, then the store release.

## Phase 0. Decisions and accounts

Pete:

- Open an Expo account for builds and over-the-air updates.
- Turn on developer options and USB debugging on the S24 Ultra.
- Name the Godfrey work the book's structure leans on.

Claude:

- Generate four style tests of scene 4 (the Son of man among the candlesticks): painterly, stained glass, woodcut, and illuminated manuscript. Pete picks one, and it sets both the art guide and Christ's character design.

Done when the art style is picked and the Expo account exists. The Play account is not needed until Phase 6.

## Phase 1. App skeleton

Get the feel right with placeholder content before any real content exists.

- Expo project with TypeScript, Expo Router, Reanimated, expo-image, and expo-sqlite.
- Vertical snap feed with six placeholder scenes and the progress rail.
- Overlay system: slide up, swipe down to dismiss, and "Back to the story" returning to the exact scene and position. Rule 2.1 gets an automated test here, because every later feature depends on it.
- Design tokens from spec section 6: colors, Source Serif 4, type scale, motion timings, reduce-motion.
- A development build installed on the S24 Ultra.

Done when Pete scrolls placeholder scenes on his phone at 120 frames a second and every overlay returns cleanly to the story.

## Phase 2. Content pipeline

Build the data and the checks before writing chapter content, so the rules in spec section 2 are enforced by code, not memory.

- JSON schemas for book, chapter, scene, tappable region, and lens entries.
- Importer from Scarlet Thread: graph nodes and edges, timeline entries, and sources, keeping Scarlet Thread ids. ESV quotes are dropped on import.
- Scripture: a public domain KJV text of Revelation and the Old Testament passages in the chapter 1 seed graph.
- Commentary: Durham, Henry (Tong), and Poole on Revelation from public domain sources such as CCEL, split by verse.
- Westminster: a public domain text of the Standards, with the proof-text index used to find where each verse is cited.
- A validator that fails the build when:
  - a quote does not match the KJV text exactly
  - a tappable or highlight uses a word not in the KJV verse
  - an edge or claim has no source
  - a node id does not resolve
  - text contains a dash used as punctuation
  - an image or line has not been approved by Pete

Done when the validator passes on a sample scene and fails on a planted error of each kind.

## Phase 3. Chapter 1 content

- Draft narration for the six scenes in spec section 7.1.
- Draw tappable regions for each scene's objects and map them to graph nodes.
- Create scene nodes for chapter 1 under `rv_christ` and add the seed graph edges from section 7.3, each with a source and a confidence flag.
- Write the plain-language summaries for each commentary tab.
- Confirm Westminster Confession 21.7 (Revelation 1:10) and Larger Catechism 156 (Revelation 1:3) against a proof-text edition.
- Produce six scene images in the chosen style and ElevenLabs narration.
- Pete reviews everything. Corrections go back through the validator.

Done when Pete has approved every line, image, tappable, and edge.

## Phase 4. Lenses, Scripture, and trails

- People, Places (map with the seven cities and Patmos), and Time (two tracks) lenses.
- Graph lens: native list view first, then the network view in a WebView reusing Scarlet Thread's Cytoscape setup.
- Scripture overlay with verse highlighting, and commentary tabs under it.
- Curiosity trails with the breadcrumb.
- Progress marks, notes, and note export.

Done when every scene opens every layer and the trail breadcrumb always leads back to the story.

## Phase 5. Milestone 1 ship and review

- Performance pass on the S24 Ultra: 120 frames a second while scrolling, one-scene preload, cold start under two seconds.
- Accessibility pass: contrast, 48 dp targets, TalkBack labels on tappables.
- Release to Google Play internal testing and install on Pete's phone.
- Review with Pete: what worked, what felt thin, what he wished he could tap. Update the template and this plan.

Done when spec section 7.5 is met on Pete's phone.

## Phase 6. Chapters 2 to 22, then the store

Each chapter runs the loop in spec section 8. Chapter content ships to Pete's phone over the air without a new store build. Each chapter's new scene nodes and edges go back to Scarlet Thread as a pull request.

A few months before chapter 22, once the Tocque Media DBA is filed:

- Get a D-U-N-S number for the LLC (free from Dun & Bradstreet, can take a few weeks).
- Open a Google Play developer account as an organization (one-time $25 fee), with Tocque Media as the developer name. Allow time for Google's verification.

Before the version 1 store release, after chapter 22:

- One-time in-app purchase through Google Play Billing and the local trial timer.
- Store listing: screenshots and a short video of the feed, a tappable, and the graph.
- Licensing check: commercial rights for art and narration, KJV terms if listing in the UK.
- Settle price and trial length (spec section 11).
- Closed testing with a small group (family, Faith Presbyterian), then production.

## After version 1

- iPhone build from the same codebase, with sign-in and sync added at that point.
- Mac through the web build.
- The second book (Daniel, Ezekiel, or Isaiah), after settling how to treat Old Testament appearances that may be Christ (spec section 11).

## First three steps

1. Pete opens a free Expo account.
2. Claude generates the four style tests for scene 4.
3. Claude scaffolds the Expo project (Phase 1) in this repo.
