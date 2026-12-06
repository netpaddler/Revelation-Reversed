# Revelation Reversed: Build Plan

December 6, 2026. Built from [SPEC.md](SPEC.md), Revision 4.

Milestone 1 is Revelation chapter 1 running on Pete's S24 Ultra. At a steady pace it is about 8 to 10 weeks away. After that, each chapter takes as long as Pete's study of it, likely 1 to 3 weeks, so all 22 chapters land roughly a year out. Pete's pace sets the schedule, not the code.

## How the work runs

- **Code and content** live in this repo. Claude writes them in sessions like this one, or in headless jobs on Pete's MacBook.
- **Builds** run on Expo's build service (EAS). Each build gives an install link Pete opens on the S24. No Play Store is needed until the store release.
- **Chapter updates** reach the phone over the air through EAS Update. A new install is needed only when native code changes.
- **Review** happens on the phone. Pete's corrections come back as notes in the app or in chat, and nothing ships without his approval.

## Phase 0. Setup and art direction (about 1 week)

Pete:

1. Open a free Expo account and create an access token for builds.
2. Pick an image model. It needs an API, commercial-use rights, and reference images so Christ, John, and the angels look the same in every scene. OpenAI's image API and Google's Imagen both qualify. Provide its API key through the secure credential form, never in chat.
3. Open an ElevenLabs account on a paid plan that includes commercial use, and pick a narrator voice from a short sample set Claude prepares.
4. Turn on developer options on the S24 Ultra and allow installs from the Expo link.
5. Name the Godfrey work the book's structure leans on.

Claude:

- Generate four style tests of scene 4, the Son of man among the candlesticks: painterly, stained glass, woodcut, and illuminated manuscript. Pete picks one. It sets the art guide and the character designs for Christ and John.

Done when the style, voice, and character designs are picked.

## Phase 1. App skeleton (1 to 2 weeks)

Get the feel right with placeholder content before real content exists.

- Expo project with TypeScript, Expo Router, Reanimated, expo-image, and expo-sqlite.
- Vertical snap feed with six placeholder scenes and the progress rail.
- Overlays that slide up, dismiss with a swipe down, and return to the exact scene and position. Rule 2.1 gets an automated test here, because every later feature depends on it.
- Design tokens from spec section 6: colors, Source Serif 4, type scale, motion, reduce-motion.
- First EAS build installed on the S24.

Done when Pete scrolls the placeholders at 120 frames a second and every overlay returns cleanly to the story.

## Phase 2. Content pipeline (1 to 2 weeks)

Build the data and the checks first, so the spec's rules are enforced by code, not memory.

- JSON schemas for book, chapter, scene, tappable region, and lens entries.
- Importer from Scarlet Thread for graph, timeline, and sources, keeping its ids. ESV quotes are dropped on import.
- Public domain KJV text of Revelation and the Old Testament passages in the chapter 1 seed graph.
- Durham, Henry (Tong), and Poole on Revelation from public domain sources such as CCEL, split by verse.
- A public domain text of the Westminster Standards with its proof-text index.
- A validator that fails the build when a quote does not match the KJV, a tappable uses a word not in its verse, an edge or claim has no source, a node id does not resolve, text has a dash used as punctuation, or anything is not yet approved by Pete.

Done when the validator passes a sample scene and catches a planted error of each kind.

## Phase 3. Chapter 1 content (2 to 3 weeks, mostly Pete's review)

- Narration for the six scenes in spec section 7.1.
- Six scene images in the chosen style.
- Tappable regions mapped to graph nodes.
- Chapter 1 scene nodes under `rv_christ` and the seed edges from spec section 7.3, each sourced and flagged.
- Plain-language summaries for each commentary tab.
- Westminster Confession 21.7 and Larger Catechism 156 confirmed against a proof-text edition.
- ElevenLabs narration recorded after the text is approved.

Done when Pete has approved every line, image, tappable, and edge.

## Phase 4. Lenses, Scripture, and trails (about 2 weeks)

- People, Places, and Time lenses.
- Graph lens: native list view first, then the network view reusing Scarlet Thread's Cytoscape setup in a WebView.
- Scripture overlay with verse highlighting and commentary tabs.
- Curiosity trails with the breadcrumb and "Back to the story."
- Progress marks, notes, and note export.

Done when every scene opens every layer and every trail leads back to the story.

## Phase 5. Milestone 1 (about 1 week)

- Performance on the S24: 120 frames a second, one-scene preload, cold start under two seconds.
- Accessibility: contrast, 48 dp targets, TalkBack labels on tappables.
- Final build on Pete's phone.
- Review: what worked, what felt thin, what he wished he could tap. The template and this plan get updated.

Done when spec section 7.5 is met on Pete's phone.

## Phase 6. Chapters 2 to 22

Each chapter runs the loop in spec section 8 and reaches the phone over the air. Each chapter's new nodes and edges go back to Scarlet Thread as a pull request.

Pete, in parallel, anytime before chapter 18 or so:

1. File the Tocque Media DBA.
2. Get a free D-U-N-S number for the LLC. It can be done now, under the LLC's legal name.
3. Open a Google Play developer account as an organization ($25 one time), with Tocque Media as the developer name.

## Phase 7. Store release

- One-time in-app purchase through Google Play Billing and the local trial timer.
- Store listing: screenshots and a short video of the feed, a tappable, and the graph.
- Licensing check: commercial rights for art and narration, KJV terms if listing in the UK.
- Price and trial length settled.
- Closed test with a small group (family, Faith Presbyterian), then production.

## After version 1

- iPhone from the same codebase, with sign-in and sync added then.
- Mac through the web build.
- The second book (Daniel, Ezekiel, or Isaiah).

## Costs

Confirm prices at signup. They change.

| Item | When | Cost |
|---|---|---|
| Expo account and builds | Phase 0 | Free tier is enough for one developer |
| Image model API | Phase 0 on | Pay per image. Tens of dollars a chapter, including retries |
| ElevenLabs | Phase 0 on | Monthly plan with commercial use, low tens of dollars |
| D-U-N-S number | Phase 6 | Free |
| Google Play developer account | Phase 6 | $25 one time |
| Google's commission | After launch | 15% on the first $1M of sales a year for most developers |

## Decisions Pete owes, and when

| Decision | Needed by |
|---|---|
| Image model | Phase 0 |
| Art style and character designs | End of Phase 0 |
| Narrator voice | End of Phase 0 |
| Godfrey work | Phase 2 |
| Old Testament appearances of Christ | Before the second book |
| Price and trial length | Phase 7 |
| ESV through Crossway | After launch, if ever |

## First three steps

1. Pete opens the Expo account and picks the image model.
2. Claude generates the four style tests for scene 4.
3. Claude scaffolds the Expo project in this repo.
