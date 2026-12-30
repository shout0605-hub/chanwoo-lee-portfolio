(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") !== "true";
      menuButton.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));
  }

  const filters = [...document.querySelectorAll(".filter")];
  const cards = [...document.querySelectorAll(".project-card")];
  filters.forEach(button => button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    cards.forEach(card => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  }));

  const projects = [
    {category:"01 / BRANDING · POSTER DESIGN",title:"장성 황룡강 노란꽃축제",description:"지역 축제가 가진 자연과 계절의 이미지를 노란꽃과 황룡이 캐릭터를 중심으로 시각화한 브랜딩·포스터 프로젝트입니다. 최종 공개 시 승인된 포스터 원본과 캐릭터 제작 파일을 연결합니다.",role:"BRANDING / POSTER / CHARACTER CONCEPT",status:"원본 이미지·편집 소스 연결 대기"},
    {category:"02 / POSTER DESIGN",title:"밀양아리랑 대축제",description:"영남루와 밀양아리랑의 전통 연희를 중심으로 축제의 분위기를 표현한 포스터 프로젝트입니다. 승인된 최종 시안 원본 확인 후 제출 규격 이미지로 교체합니다.",role:"POSTER DESIGN / VISUAL CONCEPT",status:"최종 승인본 이미지 연결 대기"},
    {category:"03 / VIDEO · MOTION GRAPHICS",title:"BEYOND THE LIGHT",description:"빛을 주제로 한 몰입형 미디어아트 경험을 소개하는 영상·디지털 프로젝트입니다. 실제 웹 데모와 영상 자산은 검증된 원본 경로를 확인한 뒤 연결합니다.",role:"VIDEO / MOTION GRAPHICS / WEB DEMO",status:"검증된 프로젝트 소스와 미디어 연결 대기"},
    {category:"04 / WEB · INTERACTION",title:"인터랙티브 프로모션 웹사이트",description:"전시 공간의 몰입감과 탐색 경험을 디지털 인터랙션으로 확장하는 웹 프로젝트입니다. 독립된 HTML·CSS·JS 원본이 확인되면 실제 화면과 기능을 연결합니다.",role:"WEB DESIGN / INTERACTION",status:"독립 프로젝트 원본 소스 연결 대기"},
    {category:"05 / AI · CINEMATIC VIDEO",title:"나를 짓는중",description:"하나의 빛에서 시작해 세계를 만들고, 무너진 세계를 지나 스스로를 다시 짓는 과정을 담은 AI 시네마틱 영상 프로젝트입니다.",role:"AI CONCEPT / STORYBOARD / CINEMATIC VIDEO",status:"최종 영상·승인된 개별 장면 자산 연결 대기"}
  ];
  const dialog = document.querySelector(".project-dialog");
  if (dialog) {
    const close = dialog.querySelector(".dialog-close");
    document.querySelectorAll(".project-open").forEach(link => link.addEventListener("click", event => {
      event.preventDefault();
      const project = projects[Number(link.dataset.project)];
      if (!project) return;
      document.querySelector("#dialog-category").textContent = project.category;
      document.querySelector("#dialog-title").textContent = project.title;
      document.querySelector("#dialog-description").textContent = project.description;
      document.querySelector("#dialog-role").textContent = project.role;
      document.querySelector("#dialog-status").textContent = project.status;
      dialog.showModal();
    }));
    close.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  }
})();