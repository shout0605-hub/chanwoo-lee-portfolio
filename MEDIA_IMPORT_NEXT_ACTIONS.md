# MEDIA IMPORT NEXT ACTIONS

Updated: 2026-12-30
Repository: shout0605-hub/chanwoo-lee-portfolio
Purpose: operational handoff for integrating approved original media without substituting unapproved candidates.

## 1. Current deployed site source

The repository contains a real site source tree:
- `index.html`
- `assets/css/style.css`
- `assets/css/project.css`
- `assets/js/main.js`
- `projects/yellow-bloom/index.html`
- `projects/miryang-arirang/index.html`
- `projects/beyond-the-light/index.html`
- `projects/interactive-promotion/index.html`
- `projects/nareul-jitneunjung/index.html`

The earlier statements in some audit documents claiming the repository contains documentation only are stale and superseded by this inventory.

## 2. Media integration status by project

| Project | Current page treatment | Verified source media path | Integration decision |
|---|---|---|---|
| 01 장성 황룡강 노란꽃축제 | CSS artwork / project narrative; YELLOW BLOOM page exists | No approved original poster/character binaries in this repository | Hold original image placement until exact approved files are available |
| 02 밀양아리랑 대축제 | CSS artwork / project narrative | No poster binary in this repository | Use only the user's confirmed final submission; do not substitute similarly named candidates |
| 03 BEYOND THE LIGHT | Gallery and video elements reference raw GitHub URLs in `shout0605-hub/1202` | `assets/images/g1.jpg`–`g9.jpg`, `assets/videos/conv.mp4`, `assets/videos/exp.mp4` in source repository `1202` | Remote references are wired; copy a single canonical media tree locally before claiming the site ZIP is self-contained |
| 04 인터랙티브 프로모션 웹사이트 | Portfolio concept/prototype with working interactions | Independent approved project media bundle not identified | Keep current concept prototype; do not relabel BEYOND THE LIGHT or YELLOW BLOOM as this project |
| 05 나를 짓는중 | Storyboard/visual-development narrative; CSS temporary visuals | Seven S-series study stills and one composite storyboard exist in Library; not present in this repo | Do not force-map studies to eight scenes or present them as final scene exports |

## 3. Exact remaining binary intake

### Project 01
- Approved poster image (exact final version).
- 황룡이 character board / isolated character exports, only if approved for public use.
- Optional campaign/branding boards selected from existing Library sources.
- Confirm and replace any historical 2026 dates and unofficial logo treatments before presenting them as live event information.

### Project 02
- Exact user-approved final submitted image (not an inferred 시안1 candidate).
- Verify actual format, dimensions, and file size from the binary itself.
- Preserve the artwork; do not redesign during import.

### Project 03
- Copy one canonical media tree from `shout0605-hub/1202`:
  - `assets/images/g1.jpg`–`g9.jpg`
  - optionally WebP and 480px WebP variants after checking page source references
  - `assets/videos/conv.mp4`, `assets/videos/exp.mp4`
- Update the project's references to local relative paths and verify both video sources.

### Project 05
- Approved protagonist reference image, if one is selected.
- Eight individual final scene images or the actual final video.
- Until then, keep S-series studies clearly labelled as visual development and the composite as a storyboard sheet.

## 4. Technical import and QA sequence

1. Receive/materialize exact approved binary files.
2. Record original filename, byte size, dimensions, format, SHA-256, approval status, intended project, and alt text.
3. Copy assets into project-scoped paths under `assets/images/<project-slug>/` and `assets/videos/<project-slug>/`.
4. Change only the matching page media references; preserve layout and existing source content.
5. Check relative paths under the GitHub Pages project subdirectory.
6. Check image decode, intrinsic dimensions, responsive crop, lazy-loading, video metadata and playback, and console/network 404s.
7. Commit, wait for Pages deployment success, then test the public routes.
8. Package the exact deployed tree into the final ZIP only after local media is included and verified.

## 5. Current limitations

The connected GitHub file writer supports UTF-8 text and Git object operations, but no direct binary upload from the Library into the repository has been completed in this workflow. Do not claim media binaries were imported based on a Library search result or a raw URL reference.

The public Pages workflow completed successfully. Independent browser verification of the public site remains outstanding; deployment success alone is not browser QA.
