# Source Inventory — CHANWOO LEE Creative Portfolio

Audit date: 2026-12-30
Repository: https://github.com/shout0605-hub/chanwoo-lee-portfolio
Scope: read-only inventory of the six pre-existing project repositories. No original project repository was modified.

## 1. Existing project repositories

| Repository | Verified current contents | Portfolio handling |
|---|---|---|
| `1001` | Empty root on `main` at audit time | No usable site source confirmed; do not infer its contents from older notes. |
| `test-` | `index.html`, `favicon.png`, `imgs/` with Mudeungsan National Park imagery | Separate Mudeungsan page; not the personal portfolio homepage. |
| `1006` | SK hynix landing page: `index.html`, `css/style.css`, `js/main.js`, `img/`, `hynix-site.zip` | Separate SK hynix project; candidate portfolio work only if selected. |
| `1105` | Osulloc chamomile/lavender landing page: `index.html`, `css/style.css`, `js/main.js`, `assets/` including `hero.mp4` and product imagery | Separate product landing page; do not mistake for the personal portfolio site. |
| `1201` | `BEYOND_THE_LIGHT_site3/` with HTML, CSS, JS, images and videos | BEYOND THE LIGHT project source. |
| `1202` | BEYOND THE LIGHT source at repository root with HTML, CSS, JS, images and videos | BEYOND THE LIGHT project source. |

## 2. BEYOND THE LIGHT duplicate-source finding

The current `1201/BEYOND_THE_LIGHT_site3` and `1202` source trees contain matching Git blob hashes for the core files:
- `index.html`: `b95a43d01b24197ebaaabafe3352d669a19ef041`
- `css/style.css`: `2f7104b9f78bd182b17dc13cdd9a2bfe466829d5`
- `js/main.js`: `e4ff30c895c4776cf22842a535fdec7917b76056`
- `README.txt`: `7ab1a2891c14cfa8593a5042ee236de3639e0187`

The image and video directory tree identifiers also match between the two copies. The README describes 9 visual assets (JPEG, WebP and 480px WebP variants) and two videos: `conv.mp4` and `exp.mp4`. The site includes an image gallery, responsive image variants, a video player and a demo-only ticket flow. Its exhibition dates, venue and ticket details are concept/demo content, not a real booking or payment service.

Do not maintain two independent copies in the portfolio package. Treat the current `1202` root version as the simplest source reference, while preserving both original repositories unchanged.

## 3. Confirmed personal portfolio requirements

- Hybrid C portfolio: one-page homepage plus individual project detail pages.
- Five featured projects, in order:
  1. YELLOW BLOOM — Jangseong Hwangryonggang Yellow Flower Festival
  2. THE SPIRIT OF ARIRANG — Milyang Arirang Grand Festival
  3. BEYOND THE LIGHT — Video / Motion Graphics
  4. INTERACTIVE PROMOTION — Interactive Promotion Website
  5. THE FIRST DOT — AI Cinematic Video
- Exclude the Ilumiel cosmetics advertisement; use BEYOND THE LIGHT instead.
- Responsive desktop/tablet/mobile layouts; editorial, image-led design.
- Hwangryongi is a supporting guide/mascot; the user's brand and portfolio work remain the focus.
- Colors: cream `#F5F0E5`, yellow `#F5CE39`, black `#202020`, green `#78945C`.
- Intro copy: “브랜드의 본질을 발견하고, 가치를 경험으로 연결하는 마케터 이찬우입니다.”
- Include About and Contact sections.
- Deployment target: free GitHub Pages URL and a matching final ZIP.

## 4. Pending source intake — do not mark complete

The latest approved personal-portfolio website source ZIP has not yet been received and inspected in this audit. The current portfolio repository still has no root `index.html` or production website assets. Do not publish a placeholder or relabel an older archive as the latest source.

When the approved source ZIP is available:
1. Inspect its full folder tree and identify the actual homepage entry point.
2. Compare its HTML/CSS/JS and media against the approved project requirements above.
3. Check image/video dimensions, relative paths, case sensitivity, missing files and duplicates.
4. Make only agreed changes; preserve the original six project repositories.
5. Verify desktop/mobile rendering, navigation, media loading, console and 404 errors.
6. Deploy the exact verified version from `main` / repository root using GitHub Pages.
7. Package that same verified version as `CHANWOO_LEE_CREATIVE_PORTFOLIO_FINAL.zip`.

## 5. Important media verification note

The user previously supplied a vertical BEYOND THE LIGHT video named `기획3.mp4`. The existing `conv.mp4` and `exp.mp4` in repository `1202` are not confirmed to be byte-identical to that upload. Match the approved final media by inspecting the supplied source package; do not substitute based only on filename or duration.
