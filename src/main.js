const projects = [
  ["Музей Мирового океана", "2025", "Видео · Интерактив · Звук", "/assets/ocean.png", "https://www.behance.net/gallery/214934681/muzej-mirovogo-okeana"],
  ["Пушкинский литературный ландшафт", "2023", "Интерактив · Видео · Звук", "/assets/pushkin.png", "https://www.behance.net/gallery/212964969/pushkinskij-literaturnyjlandshaft"],
  ["Каникулы в Арктике", "2023", "Видео · Интерактив · Проекции", "/assets/arctic.png", "https://www.behance.net/gallery/161766513/kanikuly-v-arktike"],
  ["Баррикада", "2024", "Видео · Медиаинсталляции", "/assets/barricade.png", "https://www.behance.net/gallery/218404553/shou-rum-zavoda-barrikada"],
];

const competencies = [
  ["Интерактивные приложения", "Проектируем понятные цифровые интерфейсы, которые вовлекают посетителя в историю."],
  ["Видео и CGI", "Создаём документальное видео, анимацию и компьютерную графику для экранов любого формата."],
  ["AR / VR / MR", "Дополняем физическое пространство цифровыми слоями и новыми сценариями взаимодействия."],
  ["Медиаинсталляции", "Соединяем контент, оборудование и пространство в цельный посетительский опыт."],
  ["Проекции", "Работаем с панорамами, мэппингом и сложной геометрией экспозиционных поверхностей."],
  ["Звук", "Создаём аудиоспектакли, саунд-дизайн и многоканальные звуковые среды."],
];

const processStages = [
  ["Исследуем задачу", "Определяем аудиторию, контекст площадки и главную мысль, которую должен унести посетитель."],
  ["Создаём идею и сценарий", "Находим выразительный образ, собираем драматургию и переводим экспертный материал в живую историю."],
  ["Проектируем решение", "Подбираем форматы, технологии и механику взаимодействия, формируем смету и план производства."],
  ["Производим контент", "Объединяем работу режиссёров, дизайнеров, разработчиков, аниматоров и звукорежиссёров."],
  ["Запускаем на площадке", "Интегрируем контент, тестируем пользовательский опыт и доводим систему до стабильной работы."],
];

const arrow = (diagonal = false) => `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${diagonal ? "M5 15 15 5M8 5h7v7" : "M3 10h14m-5-5 5 5-5 5"}"/></svg>`;
const logo = `
  <img class="logo-mark" src="/assets/logo-mark.png" alt="">
  <span class="logo-copy">
    <span class="logo-title">Погружение</span>
    <span class="logo-subtitle">Студия цифрового контента</span>
  </span>`;

document.querySelector("#root").innerHTML = `
  <header class="header">
    <a class="logo" href="#top" aria-label="Погружение, на главную">${logo}</a>
    <button class="menu-button" aria-expanded="false">Меню</button>
    <nav class="nav" aria-label="Основная навигация">
      <a href="#projects">Проекты</a><a href="#competencies">Компетенции</a><a href="#about">О студии</a>
    </nav>
    <a class="header-cta" href="#contact">Обсудить проект ${arrow(true)}</a>
  </header>
  <main>
    <section class="hero" id="top">
      <div class="hero-copy">
        <h1>Создаём пространства, в которые хочется погружаться</h1>
        <div class="hero-note">
          <p>Мультимедийный контент для музеев, выставок и корпоративных пространств: от идеи и сценария до запуска на площадке.</p>
          <a class="text-link" href="#contact">Обсудить проект ${arrow(true)}</a>
        </div>
      </div>
      <div class="aperture-wrap" aria-hidden="true"><div class="scan-line"></div><div class="aperture">${Array.from({length: 48}, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div></div>
      <a class="scroll-cue" href="#projects">Смотреть работы <span>↓</span></a>
    </section>
    <section class="projects section-dark" id="projects">
      <div class="section-head">
        <div><span class="section-index">01 / Проекты</span><h2>Выбранные<br>проекты</h2></div>
        <p>Работы, в которых содержание, технология и пространство говорят на одном языке.</p>
      </div>
      <div class="featured-project">
        ${projects.slice(0, 1).map((p) => `
          <a class="project featured" href="${p[4]}" target="_blank" rel="noreferrer">
            <div class="project-media"><img src="${p[3]}" alt=""><span class="project-arrow">${arrow(true)}</span></div>
            <div class="project-meta"><span>${p[1]}</span><h3>${p[0]}</h3><p>${p[2]}</p></div>
          </a>`).join("")}
      </div>
      <div class="gallery-heading">
        <span>Другие проекты</span>
        <div class="gallery-controls">
          <button class="gallery-button gallery-prev" type="button" aria-label="Предыдущие проекты">${arrow()}</button>
          <button class="gallery-button gallery-next" type="button" aria-label="Следующие проекты">${arrow()}</button>
        </div>
      </div>
      <div class="project-rail" tabindex="0" aria-label="Галерея проектов">
        ${projects.slice(1).map((p) => `
          <a class="project" href="${p[4]}" target="_blank" rel="noreferrer">
            <div class="project-media"><img src="${p[3]}" alt=""><span class="project-arrow">${arrow(true)}</span></div>
            <div class="project-meta"><span>${p[1]}</span><h3>${p[0]}</h3><p>${p[2]}</p></div>
          </a>`).join("")}
      </div>
      <a class="text-link all-projects" href="https://www.behance.net/metaforma" target="_blank" rel="noreferrer">Все проекты на Behance ${arrow(true)}</a>
    </section>
    <section class="competencies" id="competencies">
      <div class="section-head light-head">
        <div><span class="section-index">02 / Компетенции</span><h2>Что мы<br>делаем</h2></div>
        <p>Подбираем технологию под задачу, а не задачу под технологию.</p>
      </div>
      <div class="competency-list">
        ${competencies.map((c, i) => `
          <button class="competency ${i === 0 ? "active" : ""}" aria-expanded="${i === 0}">
            <span class="competency-number">${String(i + 1).padStart(2, "0")}</span>
            <span class="competency-content"><strong>${c[0]}</strong><span class="competency-description">${c[1]}</span></span>
            <span class="plus">${i === 0 ? "−" : "+"}</span>
          </button>`).join("")}
      </div>
    </section>
    <section class="about section-dark" id="about">
      <div class="about-statement">
        <span class="section-index">03 / О студии</span>
        <h2>Мы соединяем креатив, технологию и экспертизу, чтобы идеи становились впечатлениями.</h2>
        <p>Работаем в Санкт-Петербурге и реализуем проекты по всей стране. Берём на себя сценарий, редактуру, продюсирование и интеграцию в экспозицию.</p>
      </div>
      <div class="process">
        <span class="section-index">Процесс работы</span>
        <ol>${processStages.map((stage, i) => `
          <li tabindex="0" aria-describedby="process-tip-${i}">
            <span class="process-number">${String(i+1).padStart(2,"0")}</span>
            <span class="process-title">${stage[0]}</span>
            <span class="process-tooltip" id="process-tip-${i}" role="tooltip">${stage[1]}</span>
          </li>`).join("")}</ol>
        <div class="process-line"><span></span></div>
      </div>
    </section>
    <section class="contact" id="contact">
      <div class="contact-intro"><span class="section-index">04 / Контакты</span><h2>Расскажите<br>о вашем проекте</h2><p>Ответим, уточним задачу и предложим следующий шаг.</p></div>
      <div class="form-shell">
        <form>
          <label>Имя<input name="name" required></label><label>Компания<input name="company"></label>
          <label>Почта<input type="email" name="email" required></label><label>Телефон<input type="tel" name="phone"></label>
          <label class="full">О проекте<textarea name="project" rows="4" required></textarea></label>
          <button class="submit" type="submit">Отправить запрос ${arrow(true)}</button>
          <small>Отправляя форму, вы соглашаетесь с политикой конфиденциальности.</small>
        </form>
      </div>
    </section>
  </main>
  <footer>
    <a class="logo" href="#top">${logo}</a>
    <p>190020, Санкт-Петербург<br>наб. Обводного канала, 199–201<br>литер Н, офис 14</p>
    <p><a href="mailto:prod@meta-forma.ru">prod@meta-forma.ru</a><br><a href="tel:+79630640558">+7 (963) 064-05-58</a></p>
    <div class="social"><a href="https://www.behance.net/metaforma" target="_blank" rel="noreferrer">Behance ${arrow()}</a><a href="#top">Наверх ↑</a></div>
    <small>© Погружение, 2026</small>
  </footer>`;

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("nav-open");
  menuButton.textContent = open ? "Закрыть" : "Меню";
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", () => {
  nav.classList.remove("nav-open");
  menuButton.textContent = "Меню";
  menuButton.setAttribute("aria-expanded", "false");
});

document.querySelectorAll(".competency").forEach((button) => {
  button.addEventListener("click", () => {
    const wasActive = button.classList.contains("active");
    document.querySelectorAll(".competency").forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-expanded", "false");
      item.querySelector(".plus").textContent = "+";
    });
    if (!wasActive) {
      button.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      button.querySelector(".plus").textContent = "−";
    }
  });
});

const rail = document.querySelector(".project-rail");
const prevButton = document.querySelector(".gallery-prev");
const nextButton = document.querySelector(".gallery-next");

const galleryStep = () => {
  const card = rail.querySelector(".project");
  const gap = Number.parseFloat(getComputedStyle(rail).columnGap) || 0;
  return card ? card.getBoundingClientRect().width + gap : rail.clientWidth;
};

const updateGalleryButtons = () => {
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  prevButton.disabled = rail.scrollLeft <= 2;
  nextButton.disabled = rail.scrollLeft >= maxScroll - 2;
};

prevButton.addEventListener("click", () => rail.scrollBy({ left: -galleryStep(), behavior: "smooth" }));
nextButton.addEventListener("click", () => rail.scrollBy({ left: galleryStep(), behavior: "smooth" }));
rail.addEventListener("scroll", updateGalleryButtons, { passive: true });
window.addEventListener("resize", updateGalleryButtons);
updateGalleryButtons();

document.querySelector("form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector(".form-shell").innerHTML = `
    <div class="success" role="status">
      <span>Запрос принят</span>
      <h3>Спасибо. Мы свяжемся с вами в ближайшее рабочее время.</h3>
      <button class="text-link" type="button" onclick="window.location.reload()">Отправить ещё один запрос ${arrow()}</button>
    </div>`;
});
