# BEYOND THE LIGHT — Media & Portfolio Integration Audit

Last checked: 2026-12-30
Purpose: prepare the BEYOND THE LIGHT project for the personal portfolio website.
Source files inspected: Library `index(1).html`, Library `main.js`, and repository inventory notes for `1201` / `1202`.

## 1. Confirmed project structure and experience

The inspected website is a single-page immersive exhibition concept with these sections:

1. Hero / exhibition identity
2. Prologue / exhibition introduction
3. Three experience zones: Nature, Time, Emotion
4. Visual Archive gallery (nine image slots, g1–g9)
5. Film player with two selectable films
6. Ticket / reservation demonstration
7. Footer and responsive navigation

The JavaScript defines nine image paths under `assets/images/g1.jpg` through `g9.jpg`, and two video paths:
- `assets/videos/conv.mp4`
- `assets/videos/exp.mp4`

The playlist metadata in the source describes:
- `conv`: "지금 놓치면 후회할 빛의 세계", tag "예매 유도 · 18초", film label "Film 01 — The Gate", thumbnail image g7.
- `exp`: "광주에서 만나는 압도적 빛의 공간 POV", tag "체험형 · 24초", film label "Film 02 — Walkthrough", thumbnail image g1.

These are source-code labels and intended durations; actual media duration and playback integrity have not been independently verified in this audit.

## 2. Important demo / factuality safeguards

The source itself labels the booking experience as a demo and explicitly states that no real payment or reservation occurs. Preserve that disclosure in any portfolio presentation.

The source contains exhibition dates (2027-03-01 to 2027-05-31), venue text ("루미나 미디어아트센터 · 광주"), ticket prices, and promotional discount details. These are editable demo content in the code, not verified real-world event facts. In the portfolio case study:
- Present the site as a concept / working interaction demo.
- Do not describe the exhibition as an actual scheduled public event.
- Do not describe the ticket UI as a real reservation or payment service.
- Keep the no-real-payment disclosure visible in the demo if the ticket interaction is shown.
- Label dates, venue, prices, and discounts as sample content unless the user later confirms otherwise.

The gallery note says the visuals are AI-generated visuals based on the advertising video and can be replaced when actual exhibition artwork is ready. Preserve this distinction; do not call the nine gallery images documentary photographs of a real exhibition.

## 3. Separate uploaded video: `기획3.mp4`

Previously inspected upload metadata:
- Approx. 24 seconds
- 1080 × 1920
- Portrait 9:16
- Media-art visual

This does not match the current website player assumptions by aspect ratio alone: the player is designed for the two landscape-oriented exhibition-film slots, and the source code does not reference `기획3.mp4`.

No byte-level comparison has been performed between `기획3.mp4` and the repository videos `conv.mp4` / `exp.mp4`. Do not replace either existing video or claim they are the same asset without a direct comparison.

Recommended portfolio treatment:
- Keep `conv.mp4` and `exp.mp4` as the site's two embedded film assets if they are verified in the final source package.
- Treat `기획3.mp4` as a separate portrait-format process / promotional cut candidate until its intended role is confirmed against the project materials.
- If included in the portfolio case study, show it in a separate vertical-video frame rather than forcing it into the landscape player.

## 4. Portfolio case-study content plan

Recommended content hierarchy for the BEYOND THE LIGHT project detail page:

1. **Hero:** BEYOND THE LIGHT / "빛의 경계를 넘어, 감각의 새로운 차원으로" with a verified representative still or video poster.
2. **Project summary:** immersive digital media-art exhibition website concept; responsive single-page experience.
3. **Experience design:** Nature · Time · Emotion, with the three zone visuals and concise explanations.
4. **Visual archive:** nine gallery visuals, clearly identified as AI-generated concept visuals where appropriate.
5. **Motion / film:** show the verified embedded films with their actual measured durations and aspect ratios.
6. **Interaction demo:** navigation, gallery lightbox, video playlist/player, and ticket-step interaction. Explicitly label the ticket flow as a non-payment demo.
7. **Credits / role:** include only tasks and tools the creator confirms they personally completed.

## 5. Technical review checklist for final source package

- [ ] Verify that `index.html`, `css/style.css`, and `js/main.js` are from the same approved version.
- [ ] Verify all nine gallery images exist and load at their referenced paths.
- [ ] Verify `conv.mp4` and `exp.mp4` exist, decode, play, and match their poster/playlist descriptions.
- [ ] Measure actual duration, dimensions, and aspect ratio for both embedded videos.
- [ ] Inspect mobile navigation, gallery lightbox, video controls, keyboard operation, and ticket demo.
- [ ] Check console errors, missing assets, and external font/CDN dependencies.
- [ ] Compare `기획3.mp4` with the two repository videos only after the actual binaries are available in the same working environment.
- [ ] Confirm all event-like dates, prices, venue details, and promotional claims are clearly presented as sample/demo content.
- [ ] Integrate the project into the personal portfolio as a case study, not as the entire portfolio homepage.

## 6. Current status

The HTML and JavaScript source text has been inspected. The actual image/video binaries, matching CSS version, and final runtime behavior have not all been verified in this audit. This document is an integration specification, not a claim that the site has passed final QA or that the personal portfolio ZIP is complete.


## 2026-12-30 — Portfolio Project 03 Integration

The portfolio detail page for BEYOND THE LIGHT now links the confirmed source assets from `shout0605-hub/1202`:

- Gallery: g1–g9; responsive WebP variants and JPG fallback.
- Films: `assets/videos/conv.mp4` and `assets/videos/exp.mp4`.
- Homepage card: uses source image g7.
- Original project source repository is linked from the detail page.

No files in repository 1202 were changed. The portfolio uses remote raw asset URLs for now. This is suitable for online rendering subject to browser/network validation, but it does not yet produce a self-contained offline ZIP. The source project's ticket/reservation interactions are demo-only; no real booking or payment claims are made.
