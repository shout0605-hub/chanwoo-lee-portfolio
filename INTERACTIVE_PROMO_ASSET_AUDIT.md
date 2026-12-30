# INTERACTIVE_PROMO_ASSET_AUDIT
## 개인 포트폴리오 프로젝트 04 — 인터랙티브 프로모션 웹사이트

작성 목적: 포트폴리오 상세페이지에 사용할 프로젝트 서사, 화면 구성, 인터랙션 검수 항목을 정리한다. 이 문서는 현재 확인 가능한 대화 맥락을 기준으로 작성한 기획 문서이며, 실제 웹사이트 소스의 기술 감사 결과가 아니다.

## 1. 프로젝트 포지션
- 포트폴리오 분류: WEB · INTERACTION
- 프로젝트명: 인터랙티브 프로모션 웹사이트
- 포트폴리오 내 역할: 브랜드/캠페인 메시지를 정적인 소개 페이지가 아닌, 사용자의 스크롤·탐색·선택에 반응하는 디지털 경험으로 전달하는 웹 프로젝트.
- 시각 방향: 몰입형 미디어아트 공간과 전시 경험을 연상시키는 비주얼 중심 구성.
- 주의: 프로젝트의 정확한 클라이언트, 실제 운영 여부, 성과, 사용 기술, 구현 역할은 현재 근거가 부족하므로 사실처럼 기재하지 않는다.

## 2. 상세페이지 권장 흐름
1. Hero — 대표 화면을 크게 배치하고 프로젝트명과 한 줄 설명을 제시한다.
2. Project Overview — 기획 목적, 타깃, 전달 메시지를 확인된 사실만으로 요약한다.
3. Experience Concept — 사용자가 웹에서 어떤 경험을 하도록 설계했는지 핵심 키워드 3개 이내로 설명한다.
4. Key Screens — 메인 화면, 콘텐츠/정보 섹션, 인터랙션 화면, 모바일 화면 순으로 실제 캡처를 배치한다.
5. Interaction Details — 클릭·호버·스크롤·전환 등 실제 구현된 동작만 GIF 또는 짧은 영상으로 보여준다.
6. Responsive Design — PC·태블릿·모바일의 동일 화면 비교. 모바일 캡처가 확보된 경우에만 게시한다.
7. Design System — 실제 소스에서 확인한 색상, 서체, 버튼, 간격 규칙을 정리한다.
8. Role & Tools — 직접 수행한 기획·디자인·코딩·AI 활용 범위와 도구를 확인 후 명시한다.
9. Closing — 프로젝트 핵심 가치를 한 문장으로 마무리하고 다음 프로젝트로 연결한다.

## 3. 권장 대표 카피 초안
- 제목: INTERACTIVE PROMOTION
- 서브카피: 스크롤과 인터랙션으로 완성하는 몰입형 디지털 경험.
- 소개 초안: 브랜드의 메시지를 화면 안에 나열하는 데서 그치지 않고, 사용자의 탐색과 반응을 통해 자연스럽게 경험하도록 구성한 인터랙티브 웹 프로젝트.
위 문구는 포트폴리오용 카피 초안이며, 최종본은 실제 프로젝트 목적과 기능을 대조해 확정한다.

## 4. 화면 및 미디어 자산 등록표
| 자산 | 필요 자료 | 현재 확인 |
|---|---|---|
| 대표 Hero | 데스크톱 첫 화면 원본 캡처 | 원본 파일 재확인 필요 |
| 전체 페이지 | 페이지 전체 흐름 캡처 또는 실제 URL | 미확인 |
| 핵심 인터랙션 | 동작 전·후 캡처 또는 짧은 녹화 | 미확인 |
| 반응형 | 태블릿·모바일 화면 | 미확인 |
| 시각 요소 | 실제 사용 이미지·영상·아이콘 | 개별 파일 목록 미확인 |
| 소스 | HTML/CSS/JS 및 미디어 폴더 | 저장소에서 별도 확인 필요 |

## 5. 구현 검수 체크리스트
- [ ] 모든 내비게이션 링크와 앵커가 올바른 섹션으로 이동
- [ ] 클릭·호버·스크롤 기반 인터랙션이 의도대로 동작
- [ ] 모바일 터치 환경에서 hover 전용 기능의 대체 동작 제공
- [ ] PC·태블릿·모바일에서 가로 넘침 및 레이아웃 깨짐 없음
- [ ] 이미지·영상의 경로, 파일명 대소문자, 로딩 상태 확인
- [ ] 영상 자동재생 정책과 음소거/재생 컨트롤 확인
- [ ] 키보드 포커스와 기본 접근성 확인
- [ ] 콘솔 오류 및 404 요청 없음
- [ ] 외부 폰트/CDN 의존성과 오프라인 대체 상태 확인

## 6. 포트폴리오 게시 시 주의
- 실제로 구현하지 않은 인터랙션이나 기술 스택을 기재하지 않는다.
- 방문자 수, 전환율, 매출 등 검증되지 않은 성과 수치를 만들지 않는다.
- 실제 클라이언트 프로젝트가 아닌 개인/가상 콘셉트라면 그 성격을 분명히 표기한다.
- 별도 프로젝트인 BEYOND THE LIGHT와 혼동하지 않도록 프로젝트별 원본 소스와 캡처를 구분한다.
- 기존 프로젝트 저장소 및 원본 파일은 덮어쓰거나 삭제하지 않는다.

## 7. 다음 작업 순서
1. 사용자가 이전에 첨부한 대표 화면 이미지와 실제 사이트 소스의 원본 파일명을 대조한다.
2. 해당 프로젝트가 BEYOND THE LIGHT와 별개인지, 동일 프로젝트의 다른 명칭인지 확인한다.
3. 소스가 확보되면 HTML/CSS/JS 및 미디어 경로를 점검하고 실제 기능을 기록한다.
4. 검증된 화면 캡처를 기준으로 상세페이지 레이아웃을 확정한다.
5. 최종 통합 ZIP에는 승인된 최신 소스만 포함한다.

## 8. 현재 상태
- 콘텐츠 구조: 초안 정리 완료
- 실제 화면 자산 연결: 대기
- 기술 스택/인터랙션 검증: 대기
- 상세페이지 구현: 대기
- 최종 ZIP 반영: 실제 최신 홈페이지 소스 확보 후 진행


## 9. 추가 원본 대조 — 2026-12-30

Library 및 대화 파일에서 인터랙티브 프로모션 웹사이트의 독립 HTML/CSS/JS 소스와 미디어 자산을 다시 검색했다.

- 검색으로 다시 확인된 `index(1).html`은 문서 title과 내비게이션, 콘텐츠가 **BEYOND THE LIGHT**로 명시된 Project 03 원본이다.
- 함께 확인된 `main.js`는 해당 전시 웹사이트의 `assets/images/g1.jpg`~`g9.jpg`, `assets/videos/exp.mp4`, `assets/videos/conv.mp4` 경로를 사용한다.
- 따라서 이 소스는 Project 04의 독립 원본으로 재분류하지 않는다.
- 이번 검색에서는 Project 04에 해당한다고 확정할 수 있는 별도 HTML/CSS/JS 번들을 새로 찾지 못했다.
- 기존에 사용자가 첨부한 전시 공간 이미지가 Project 04의 대표 자산인지 여부도 실제 원본 파일과 연결되기 전까지 미확정으로 유지한다.

**판정:** Project 04는 독립 소스·미디어 연결 전까지 포트폴리오 상세페이지의 구조 기획만 유지한다. BEYOND THE LIGHT 소스나 YELLOW BLOOM 제품 상세 소스를 대신 넣지 않는다.


## 10. False-positive visual search result — 2026-12-30

The Library result `AI와 함께하는 웹사이트 제작 여정.png` was opened and visually inspected. It is a nine-panel illustrated process overview for planning, coding, testing, GitHub upload and GitHub Pages deployment, and its example website is visibly an SK hynix landing page. It is not the original media-art exhibition imagery or an independent Project 04 website source. Do not assign this process infographic to Project 04 or use it as a substitute for the missing project screenshots/source assets.

This additional inspection does not change the Project 04 status: its independent source bundle and confirmed original media remain unidentified.
