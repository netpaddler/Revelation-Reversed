# Revelation Reversed: App Spec, Revision 3

Source: Notion, Workspace Home Base / Personal / Faith & Formation
https://app.notion.com/p/42e362e0ca1c811ea63dedcbb24eaaaa
Pulled: 2026-12-06 (page last edited 2026-12-06)

**Revelation Reversed: full app spec, revision 3 (Dec 6, 2026)**

**Working app name: Revelation Reversed.** "Revelation" is meant in its broader sense: God's revelation across all of Scripture, not only the book of Revelation. "Reversed" refers to the reversed funnel, where story leads and Scripture is the deep dive. The name carries forward as the app adds Daniel, Ezekiel, Isaiah, and other books.

Revelation Reversed is a Reformed, story-first Bible study app. It starts with the book of Revelation and grows one chapter at a time as Pete reads and studies the book.

## 1. Purpose

- Help a reader, starting with Pete, go deep in a biblical book rather than fast. The goal is understanding, not a reading plan or a verse of the day.
- Teach from a Reformed, Westminster, Calvinist perspective, using trusted historic commentators.
- Reach a generation that scrolls by telling the book as a story first, and make the Scripture itself the reward for curiosity.
- Show the scarlet thread: how each scene connects to the people, places, and events of the whole Bible, using the Scarlet Thread entity graph Pete has already built.

## 2. Core concept: reverse the funnel

Most Bible apps lead with chapter and verse and offer commentary when you tap. This app works the other way. Each step deeper brings the reader closer to the text itself:

1. **Story:** an immersive, picture-driven narrative scene you scroll through.
2. **Lenses:** who, where, when, and how the scene connects.
3. **Scripture:** the actual verses (KJV by default), the goal of each scene.
4. **Exegesis:** the Reformed commentators on those verses, plus the Westminster Confession and Catechism proof texts.

## 3. Scope model: build one chapter at a time as Pete studies

- This isn't a finished product built all at once. The app grows one chapter at a time, alongside Pete's own reading and study of Revelation.
- Each new chapter is unlocked when Pete reaches it. He reads and studies it, and its story-first treatment is built from what he's learning and what he found worth chasing.
- The design and features get refined after each chapter based on what worked, what felt thin, and what he wished he could tap. Each chapter's build improves the template for the next.
- The whole Bible, or even all of Revelation, is never in scope upfront. The next chapter is the only thing in scope.

## 4. Core features (every chapter)

### 4.1 Scroll-first story feed

- Full-screen vertical scene cards: one image, two or three sentences of narration, and optional audio narration.
- Snap scrolling, one scene per swipe. A chapter takes a few minutes to scroll, so nothing feels like homework.
- Each scene is tied to a specific verse range, shown subtly on the card (for example, Revelation 1:12 to 16).
- Scenes follow the book's own structure, using the cycles Godfrey and Durham describe, not a newspaper-style timeline.

### 4.2 Connected lenses

Any scene can be opened from a small lens bar on the card.

- **People:** a card for each character, such as Christ, John, angels, elders, the dragon, the beasts, and the saints. Cards build up across chapters and link every scene where the person appears.
- **Places:** an animated map for real places (Patmos and the seven churches) plus a gallery for symbolic places (the throne room, Babylon, the New Jerusalem).
- **Time:** two timelines in one view. One shows John's day, around AD 95 under Domitian. The other shows where the scene sits in the book's recurring cycles, which follow a Reformed amillennial reading, not a strict sequence.
- **Graph:** a live people-and-events graph from Scarlet Thread showing how the scene ties back to Genesis, Exodus, Daniel, Ezekiel, Zechariah, and the Gospels. It's the scarlet thread made visible.

### 4.3 "Read the real thing" payoff

- One tap on any scene opens the exact passage in full, with the verses for that scene highlighted.
- From there, the reader can keep reading through the whole chapter at their own pace.
- Translation: KJV is the default starting translation. It's public domain, so it can ship in a paid app with no license. ESV remains a possible later upgrade if theTocque obtains a Crossway commercial license.

### 4.4 Reformed exegesis layer

This sits under the Scripture, organized in tabs:

- Matthew Henry
- John Calvin
- Charles Hodge (where he treats the passage)
- Matthew Poole
- James Durham, *A Commentary upon the Book of the Revelation*
- Westminster Standards: where the Confession and the Larger and Shorter Catechisms cite each verse

Each tab leads with a plain-language summary, with the full original text one tap behind it.

### 4.5 Curiosity trails

Tap any person, place, or symbol (a lampstand, the Lamb, a star, Babylon) to follow it across the scenes built so far and back into the Old Testament through the graph.

### 4.6 Progress and study notes

- Each scene can be marked "story seen" and "Scripture read." The chapter map shows how much has actually been read, not just scrolled.
- Pete's own notes and questions are saved with each scene and chapter. They feed the refinement review before the next chapter is built.
- Pause anywhere and resume where you left off.

### 4.7 Faithfulness guardrails

- Every narration line and image is tied to specific verses and Reformed sources. Nothing gets invented beyond the text.
- Symbolic imagery is labeled as symbolic, and the art should never look like a literal prediction of news events.
- All AI-drafted narration, images, and summaries get Pete's review before a chapter goes live.

## 5. Design notes

- **Feel:** reverent, cinematic, and calm. Large type, dark backgrounds, and room to breathe. A serif face for Scripture, sans serif for the interface.
- **Art direction:** one consistent illustrated style across all chapters, such as painterly or stained-glass inspired, without photorealism. Reuse character designs (Christ, John, the angels) so people recognize them chapter to chapter.
- **Scroll UX:** one idea per card, and no walls of text on the story layer. Depth always sits one tap away, never forced.
- **Interaction:** see section 11 for tappable scene objects, deep-dives through the graph, and returning to the story.
- **Lens bar:** four icons (people, places, time, graph) on every scene card, with the Scripture button always the most prominent action.
- **Audio:** optional narration per scene and for the full chapter, for walks and drives.
- **Devices:** designed phone-first for Pete's Galaxy S24 Ultra, and it also works in a desktop browser on his Mac and PC.

## 6. First milestone: Revelation 1 only

### 6.1 Story scenes

1. **The blessing (1:1 to 3).** The revelation passes from God to Christ to the angel to John to the churches. A blessing rests on whoever reads, hears, and keeps it. Image: a scroll passed hand to hand down a chain of light.
2. **Grace from the Triune God (1:4 to 8).** Greeting from the One who is, who was, and who is to come, from the seven spirits, and from Jesus Christ the faithful witness. "Behold, he is coming with the clouds." The Alpha and Omega. Image: clouds breaking open over the seven churches.
3. **John on Patmos (1:9 to 11).** John, a brother in tribulation, is exiled for the word of God. In the Spirit on the Lord's Day, he hears a voice like a trumpet telling him to write to the seven churches. Image: a lone figure on a rocky island at dawn, with a trumpet blast of light behind him.
4. **The glorified Son of Man (1:12 to 16).** John turns and sees seven golden lampstands and one like a son of man, with hair white as wool, eyes like fire, feet like burnished bronze, a voice like many waters, seven stars in his right hand, a two-edged sword from his mouth, and a face like the sun. Image: the radiant Christ among the lampstands, painted as symbol rather than literal anatomy.
5. **"Fear not" (1:17 to 18).** John falls as though dead. Christ lays his right hand on him: "Fear not, I am the first and the last, and the living one. I died, and behold I am alive forevermore, and I have the keys of Death and Hades." Image: Christ's hand on the fallen apostle, with the keys in view.
6. **The commission and the mystery (1:19 to 20).** Write what you have seen, what is, and what is to take place. The seven stars are the angels of the seven churches, and the seven lampstands are the seven churches. Image: the stars and lampstands resolving into a map of the seven cities.

### 6.2 Lenses for chapter 1

- **People:** Christ (the Son of Man), John, the seven spirits, and the angels of the churches.
- **Places:** Patmos, plus Ephesus, Smyrna, Pergamum, Thyatira, Sardis, Philadelphia, and Laodicea on the map.
- **Time:** around AD 95, under Domitian. In the book's structure, this is the prologue and the opening vision.
- **Graph:** Daniel 7 and 10 (the Son of Man, the Ancient of Days), Ezekiel 1 and 43 (the glory, the voice like many waters), Zechariah 4 (the lampstand), Exodus 19 (the trumpet at Sinai), Zechariah 12:10 and Daniel 7:13 (coming with clouds), and Isaiah 44:6 (the first and the last).

### 6.3 Exegesis for chapter 1

Henry, Calvin, Poole, and Durham on each scene's verses, with Hodge where he treats them. Westminster proof texts include Revelation 1:10 on the Lord's Day (Westminster Confession 21.7) and Revelation 1:3 on reading and hearing the Word.

### 6.4 Done when

- Pete can scroll the chapter 1 story in a few minutes on his S24 Ultra and in a browser.
- Every scene opens its lenses, its Scripture, and its commentary tabs.
- Progress and notes save and survive a reload.
- Pete has reviewed and approved all narration and images.

### 6.5 After it ships

A short review with Pete covering what worked, what felt thin, and what he wished he could tap. The template gets refined, and chapter 2 is built once he has studied it.

## 7. Chapter-by-chapter growth plan

- **The loop for every chapter:** Pete studies the chapter, then we draft the scenes and lenses, then he reviews them, the chapter ships, and we hold a refinement review. Only then does the next chapter start.
- **Planned order:** chapter 2 (letters to Ephesus, Smyrna, Pergamum, and Thyatira), then chapter 3 (Sardis, Philadelphia, and Laodicea), then the throne room in chapters 4 and 5, and onward through chapter 22. Each one ships only after Pete has studied it.
- **No fixed schedule:** Pete's pace sets the build pace.
- **Cross-chapter growth:** people cards, the map, the timeline, and curiosity trails get richer as chapters are added.
- **Beyond Revelation:** only if Pete wants to continue, the same template can be used for another book (such as Acts, Romans, or Genesis), again one chapter at a time.

## 8. Tech stack notes

- **App:** a progressive web app built with React, with a vertical snap-scroll feed. A native wrapper (Expo) for the Play Store comes only if and when it's worth it.
- **Hosting:** Cloudflare Pages for the app, R2 for images and audio, and D1 for progress, notes, and the content index.
- **Content model:** each chapter is a self-contained data package (JSON or Markdown) with its scenes, verse ranges, entities, commentary entries, images, and audio. Adding a chapter means adding content, not rewriting code.
- **Graph:** pulls from the Scarlet Thread entity graph through an export or API, with Theographic's open Bible data (people, places with coordinates, dated events) filling in the gaps.
- **Sources:** public-domain Henry, Calvin, Poole, Hodge, Durham, and the Westminster Standards (from sources like CCEL and Monergism). KJV, the default translation, is public domain. ESV would need a Crossway commercial license, held by an organization such as theTocque, since Crossway's free API key covers non-commercial use only and Crossway doesn't license to solo developers.
- **Media:** scene images follow the style guide and are reviewed for faithfulness. Narration uses ElevenLabs.
- **Build process:** headless Claude jobs on Pete's MacBook, one chapter at a time, per his standing rules.

## 9. Scripture graph: connecting Revelation to the whole Bible

Revelation is the most allusive book in the Bible, drawing constantly on Genesis, Exodus, Daniel, Ezekiel, Zechariah, Isaiah, the Psalms, and the Gospels. The app models those connections as a graph, so a reader can move from a Revelation scene outward to the passages it draws on, and back again.

### 9.1 Graph model

**Nodes (things):**

- **Scenes:** each Revelation story scene, tied to its verse range (for example, Revelation 1:12 to 16).
- **Passages:** verse ranges anywhere in Scripture (for example, Daniel 7:9 to 14).
- **People:** Christ, John, Daniel, Moses, Ezekiel, angels, the dragon, the beasts, the saints.
- **Places:** real places (Patmos, Ephesus, Sinai, Babylon, Jerusalem) and symbolic places (the throne room, the New Jerusalem).
- **Events:** the Exodus, Sinai, the exile, the crucifixion, the resurrection, the ascension, the return of Christ.
- **Themes and symbols:** the Lamb, the lampstand, the temple, the throne, the seven, the trumpet, the cloud, the keys, the bride.

**Edges (relationships), each one labeled:**

- **Alludes to / quotes:** Revelation 1:7 alludes to Daniel 7:13 and Zechariah 12:10.
- **Fulfills / echoes (type and antitype):** the Passover lamb to the Lamb who was slain.
- **Appears in:** a person, place, or symbol appears in a scene or passage.
- **Located at / happens during:** ties events and scenes to places and times.
- **Interpreted by:** links a passage to the Reformed commentators and Westminster proof texts that treat it.

Every edge carries its source (which commentator or cross-reference set supports it) and a strength (direct quote, clear allusion, or thematic echo), so the reader can tell a quotation from a softer echo. No edge goes live without a textual or Reformed source behind it, per the faithfulness guardrails.

### 9.2 How the reader uses it

- **Out from a scene:** the Graph lens on any scene card shows that scene in the center with its connected people, places, events, symbols, and passages around it. Tapping a node opens it.
- **Into a passage:** tapping a connected passage (say, Daniel 7) opens that text with the shared words or images highlighted and a one-line note on why it connects.
- **And back:** a persistent "Back to Revelation" control returns the reader to the exact scene they left, and a breadcrumb trail shows the path they took (for example, Rev 1:13, then Daniel 7:13, then Matthew 26:64).
- **Two views:** a simple list view for phone reading (grouped by Old Testament, Gospels, Epistles), and a visual network view for exploring on a larger screen.
- **Curiosity trails run on the graph:** following "the Lamb" or "the lampstand" is a walk along the graph's edges across Revelation and the rest of Scripture.

### 9.3 Chapter 1 seed graph (example)

- Scene 4 (1:12 to 16, the glorified Son of Man) connects to Daniel 7:9 to 14 and 10:5 to 6 (Son of Man, Ancient of Days, white hair, eyes of fire), Ezekiel 1:24 and 43:2 (voice like many waters), Zechariah 4 (the lampstand), Isaiah 49:2 (sword from the mouth), and Matthew 17:2 (face shining like the sun).
- Scene 2 (1:4 to 8) connects to Daniel 7:13, Zechariah 12:10, and Matthew 24:30 (coming with the clouds), and Exodus 3:14 (the One who is).
- Scene 3 (1:9 to 11) connects to Exodus 19:16 to 19 (the trumpet at Sinai) and to the Lord's Day proof text at Westminster Confession 21.7.
- Scene 5 (1:17 to 18) connects to Isaiah 44:6 and 48:12 (the first and the last), Daniel 10:9 to 12 (falling, then "fear not"), and the resurrection accounts.

### 9.4 Tie-in to Scarlet Thread

- Pete's Scarlet Thread work already tells Bible stories as a connected entity graph pointing to Christ. This app treats that graph as its backbone rather than building a second one.
- Shared entities: people, places, events, and themes use the same node IDs as Scarlet Thread, so a node like "Daniel" or "the Lamb" is the same thing in both projects.
- New from this app: Revelation scene nodes and the passage-level edges added each chapter flow back into Scarlet Thread, so every chapter Pete studies enriches both.
- Gaps (place coordinates, dated events, minor people) are filled from Theographic's open Bible data, mapped onto Scarlet Thread IDs.
- Scarlet Thread's Christ-centered framing (the thread of redemption from Genesis 3:15 to the New Jerusalem) shapes how edges are labeled and which connections are featured first.

### 9.5 Growth, chapter by chapter

- The graph grows with the app. Each chapter's content package adds its scene nodes, any new people, places, events, and symbols, and the edges Pete found worth chasing while studying that chapter.
- Edges are drafted from cross-references and the Reformed commentators, then reviewed by Pete before the chapter ships, same as narration and images.
- Nodes from earlier chapters are reused, not duplicated, so by chapter 22 the graph shows how the whole book, and the whole Bible, converges on Christ.
- The refinement review after each chapter includes the graph: which connections helped, which were noise, and what he wished he could follow.

### 9.6 Technical notes

- Stored in D1 as node and edge tables (id, type, label, verse range; source node, target node, relationship, strength, source citation), shipped per chapter as part of the chapter's data package.
- Rendered with a lightweight graph library for the network view, with the list view as the default on phone.

## 10. Monetization and distribution

### 10.1 Pricing model

- **One-time, perpetual license.** The reader pays once and owns the app. There are no subscriptions, ads, or in-app upsells on the study content.
- **Price point:** low enough that a curious reader will pay without thinking twice, but high enough that the store earns real revenue from each sale and has a reason to feature the app. The exact price gets set before launch.
- The paid price also fits the app's tone. It's a serious study tool, not an ad-supported feed.

### 10.2 Free trial, then the one-time license

- New users get a free trial of the full app, with every scene, lens, graph connection, and commentary tab unlocked. The trial lasts 30 to 60 days (the exact length is an open question).
- When the trial ends, the one-time perpetual license fee applies. Paying once unlocks the app for good. The reader's progress, notes, and place in the story carry over.
- **Why:** to balance two goals. A paid license gives the store a revenue reason to feature the app, and a free start doesn't scare off the curious first-time scroller who would never pay before seeing it.
- The trial should be long enough for a reader to finish a full chapter loop and come back for the next release, so they've felt the value before being asked to pay.
- **How on Google Play:** Google Play's built-in free trials apply to subscriptions, not one-time purchases. So the app is listed as a free download with a one-time in-app purchase that unlocks it permanently, and the app itself tracks the trial period from first launch. There's no subscription and no recurring charge.
- After the trial, an expired reader can still open the app and see their progress, with a clear, non-pushy prompt to unlock. No ads, no nagging during the story.

### 10.3 Version 1: Revelation only

- Version 1 ships with Revelation and nothing else. It goes to the store once all 22 chapters have been built, reviewed, and approved through the chapter-by-chapter loop in section 7.
- It's a complete, standalone study of one book, with no placeholders for books that don't exist yet.

### 10.4 Future books: an ongoing project, not a finished product

- After Revelation, new books roll out months apart, at the developer's own pace. The likely order follows Revelation's heaviest Old Testament sources: Daniel, Ezekiel, and Isaiah.
- Each new book follows the same loop: study, draft, review, ship, refine. Each one adds to the shared Scripture graph in section 9, so the connections between books get richer with every release.
- There's no fixed release schedule, and no book is promised before it's ready.
- The app is positioned in the store as a living project that grows over time, which gives readers a reason to keep it installed and gives the store a reason to resurface it with each update.

### 10.5 Distribution: Google Play Store first, other stores later

- **First platform:** Google Play Store is the launch platform. Other stores follow later.
- **Channel:** Google Play Store, as a free download with a one-time in-app purchase to unlock after the trial (see 10.2). This requires the native wrapper noted in section 8 (Expo, or a trusted web activity around the PWA), plus a Google Play developer account.
- **Store cut:** Google takes its standard commission on each sale. The price is set with that cut in mind.
- **Discovery:** the plan leans on the store's own reach: its search, category listings, and featuring, plus Google Play's paid store advertising to put the app in front of Bible study and Christian app shoppers. Each new-book release is a natural moment to push for featuring and run a short ad push.
- **Store listing:** screenshots and a short video of the scroll-first story feed, the lenses, and the graph, since those set the app apart from verse-first Bible apps.
- **Later stores:** other stores, such as Apple's App Store, follow after the Google Play launch proves out. Each one keeps the same model: a free trial, then the one-time perpetual license, with no subscriptions or ads.

### 10.6 Licensing implications of selling the app

- A paid app is a commercial use. KJV and the public-domain commentators (Henry, Calvin, Poole, Hodge, Durham) and the Westminster Standards are fine. ESV's free API key covers non-commercial use only, so shipping ESV in a paid app needs a commercial license from Crossway. Decision (Dec 6, 2026): KJV is the default starting translation. ESV stays a possible later upgrade if theTocque obtains a Crossway commercial license, which Crossway quotes case by case and grants only to organizations, not solo developers.
- Scene art and ElevenLabs narration need commercial-use rights under whatever plans and tools produce them.

## 11. UI and interaction design

### 11.1 Principles

- **The story is always home base (the anti-lock-in rule).** Deep-dive cards, passages, commentary, and graph views open as overlays on top of the story. They never replace it. The story scene stays loaded underneath, and one tap (or a swipe down) always brings the reader back to the exact scene and scroll position they left. However far a reader follows a trail, they're never locked into a deep dive. This rule keeps curiosity from turning into a maze that drives readers away. Every new feature must pass it.
- **Visuals carry the narrative first.** A reader should be able to follow the story from the pictures alone before reaching any text. Narration supports the image, and Scripture is the reward at the bottom of the funnel.
- **Dynamic and scroll-friendly.** Motion and vertical scrolling feel natural on a phone, with one scene per swipe and smooth transitions between scenes.
- **Enticing and beautiful.** Every scene should make the reader want to see the next one and want to tap.
- **Easy to follow.** The reader always knows where they are in the chapter, what can be tapped, and how to get back.

### 11.2 Rich visual scenes with tappable objects

- Each scene is a full-screen illustration with subtle motion: light, clouds, fire, water, and a slow camera drift or parallax as the reader scrolls.
- Objects and entities in the scene are tappable: the seven lampstands, the seven stars, the two-edged sword, the keys of Death and Hades, the throne, the Lamb, John, the angels.
- Tappable objects are hinted at gently with a soft glow or pulse the first time a scene appears. A "show tappables" toggle highlights them all, so the art isn't cluttered with icons.
- Each tappable object maps to a node in the Scripture graph (section 9), so the art and the graph stay in sync.

### 11.3 Tap to deep-dive, then return to the story

1. **Tap an object.** A short preview card slides up with its name, one line on what it means in Revelation, and its strongest connections (for example, the lampstand linked to Zechariah 4 and Exodus 25).
2. **Follow a connection.** Tapping a connection opens that passage (Ezekiel, Daniel, Isaiah, the Gospels) with the shared words or images highlighted and a one-line note on why it connects. It's drawn from the graph layer.
3. **Go deeper if wanted.** From there, the reader can open the full chapter, the Reformed commentators, or another connected node.
4. **Return to the story.** A persistent "Back to the story" button returns the reader to the exact scene and scroll position they left. A breadcrumb trail shows the path taken (for example, Rev 1:12, then Zechariah 4, then Exodus 25).

### 11.4 Navigation and orientation

- A thin progress rail shows position within the chapter (scene 4 of 6) and which scenes have had their Scripture read.
- The lens bar (people, places, time, graph) and the Scripture button stay on every scene card, with Scripture always the most prominent action, per section 5.
- Every deep-dive is one level away from the story, at most a few taps, and always reversible.

### 11.5 Motion and performance

- Animations stay subtle and reverent, never flashy. The reader can turn them off with a reduce-motion setting.
- Images and audio preload one scene ahead so scrolling never stutters on the S24 Ultra or in the browser.
- Tap targets are sized for thumbs, and all text meets accessibility contrast standards.

## 12. Growth and extensibility

Revelation is the first book, not the only one. This section makes sure the app can add Daniel, Ezekiel, Isaiah, the Gospels, and other books without restructuring.

### 12.1 Books as first-class entities

- The data model adds a book layer above chapters: **book, then chapter, then scene**. Every scene, verse range, progress mark, and note is keyed to its book.
- Each book is a self-contained package with its own:
  - **Story arc and scenes**, authored chapter by chapter.
  - **Timeline**, built for that book's structure (for example, Revelation's recurring cycles, Daniel's history and visions, Isaiah's sections and the kings of Judah, a Gospel harmony).
  - **Commentator set**, the Reformed sources that actually treat that book.
  - **Cast and art notes** that extend the shared style guide.
- People, places, events, and themes stay global in the shared graph (section 9). A book adds its scenes and edges, but it reuses existing nodes rather than duplicating them.
- The app gets a simple library screen to pick a book, with progress shown per book and per chapter. The story stays home base inside each book.

### 12.2 Per-book kickoff workflow

Every new book starts with the same repeatable steps, then runs the chapter loop from section 7:

1. **Choose the book.** Pick the next book, usually one Revelation draws on heavily (Daniel, Ezekiel, Isaiah) or a Gospel.
2. **Outline its story arc.** Map the book's structure and its major movements, and decide how it divides into chapters and scenes.
3. **Map entities to the shared graph.** Seed the book's people, places, events, and themes from Scarlet Thread (filling gaps from Theographic), and note the existing nodes it connects to, especially links back to Revelation scenes already built.
4. **Author scenes.** Run the chapter loop: study, draft scenes and lenses, review, ship.
5. **Refine.** After each chapter, and again at the end of the book, review what worked and update the template for the next book.

When a new book ships, earlier books gain new connections too. For example, Revelation 1's Son of Man scene links to Daniel 7's scene once Daniel is built, not just to the bare passage.

### 12.3 Timelines and commentators are per-book and authored at Pete's pace

- Each book's timeline and commentator set are authored as Pete studies that book, not prepared in advance for the whole Bible.
- Commentator sets differ by book. Durham, for example, treats only Revelation, and not every commentator covers every book. Each book lists only the sources that treat it.
- There's no fixed schedule for books, just as there's none for chapters. Pete's study pace sets the build pace.

### 12.4 Open question: depicting Christ before the Gospels

- Old Testament books contain appearances many Reformed interpreters read as Christ before his incarnation, such as the Angel of the LORD, the figure on the throne in Ezekiel 1, the fourth man in the fire in Daniel 3, and the Son of Man in Daniel 7.
- How (or whether) to show Christ in those scenes is an open question. It also bears on the Reformed reading of the second commandment (Westminster Larger Catechism 109), which matters to the app's audience. Options include symbolic treatments (light, glory, fire, a throne) instead of a human figure.
- The Scarlet Thread graph should inform the decision. Its Christ-centered connections show where a scene points to Christ, which helps decide whether to show that link through symbol, through the graph and Scripture, or through an image.
- Settle this before the first Old Testament book, and keep the approach consistent with how Revelation's visions of Christ are drawn.

## 13. Open questions

- What should the final art style be? Pete should pick from a small set of chapter 1 test images.
- How should the app connect to Scarlet Thread: a one-time export per chapter, or a live API? And does the Scarlet Thread graph's current schema (node IDs, relationship labels) need adjusting to carry passage-level edges?
- Is this private for Pete, or will it be shared with others (family, Faith Presbyterian small groups) later? (Partly answered by section 10: the plan is to sell it publicly on Google Play.)
- What is the exact launch price?
- Should the free trial be 30 days or 60 days?
- How should Christ be depicted, if at all, in Old Testament books before the Gospels? (See 12.4. The Scarlet Thread graph should inform this.)
- Are future books (Daniel, Ezekiel, Isaiah) included in the one-time license, or sold as separate one-time purchases?
- Should theTocque apply for a Crossway commercial license to add ESV as a later upgrade, and when (at launch or after sales prove out)?
- Which name and developer account should the store listing use (for example, theTocque or a separate studio name)?
