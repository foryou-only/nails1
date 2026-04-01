// ========== ДАННЫЕ УРОКОВ (0..20) ==========
const pagesData = {
  0: { title: "Вступление", content: `<h2>Наследие мастерства</h2><p>Добро пожаловать в курс. 20 уроков, объединяющих традиции и технику.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/dQw4w9WgXcQ?si=hello" title="Приветствие"></iframe></div><div class="task-box"><strong>Задание:</strong> запишите три цели.</div>` },
  1: { title: "Правда о профессии", content: `<h2>Плюсы и минусы</h2><p>Свобода, творчество, ответственность.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example1"></iframe></div><div class="task-box">✍️ Напишите 3 причины.</div>` },
  2: { title: "Виды маникюра", content: `<h2>Классика, аппарат, комби</h2><ul><li>Обрезной</li><li>Европейский</li><li>Аппаратный</li></ul><div class="video-block"><iframe src="https://www.youtube.com/embed/example2"></iframe></div>` },
  3: { title: "Инструментарий", content: `<h2>Инструменты</h2><p>Фрезы, пилки, стерилизатор.</p><div class="note-box">Чек-лист покупок.</div>` },
  4: { title: "Строение ногтя", content: `<h2>Анатомия</h2><p>Матрикс, кутикула, птеригий.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example3"></iframe></div>` },
  5: { title: "СанПиН", content: `<h2>Стерильность</h2><p>Сухожар, дезинфекция.</p><div class="task-box">Создайте протокол.</div>` },
  6: { title: "Безопасность мастера", content: `<h2>Защита мастера</h2><p>Вытяжка, очки, SPF.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example4"></iframe></div>` },
  7: { title: "Противопоказания", content: `<h2>Медицинские ограничения</h2><p>Грибок, онхолизис – отказ.</p><button class="quiz-btn" id="quizMedBtn">Пройти тест</button>` },
  8: { title: "Классический маникюр", content: `<h2>Пошаговая классика</h2><ol><li>Ванночка</li><li>Отодвигание</li><li>Срез</li></ol><div class="video-block"><iframe src="https://www.youtube.com/embed/example5"></iframe></div>` },
  9: { title: "Аппаратный маникюр", content: `<h2>Аппаратная техника</h2><p>Фрезы: пламя, шар, конус.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example6"></iframe></div>` },
  10: { title: "Комбинированный", content: `<h2>Комби-метод</h2><p>Аппарат + ручная доработка.</p>` },
  11: { title: "Подготовка к покрытию", content: `<h2>Дегидратор, праймер</h2><div class="note-box">Чек-лист готовности.</div>` },
  12: { title: "Базы и топы", content: `<h2>Выбор баз</h2><p>Каучуковая база, левеллер.</p>` },
  13: { title: "Техника нанесения гель-лака", content: `<h2>Идеальное покрытие</h2><p>Сотовая техника.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example7"></iframe></div>` },
  14: { title: "Выравнивание пластины", content: `<h2>Левеллер и архитектура</h2><div class="task-box">Фото до/после.</div>` },
  15: { title: "Базовые дизайны", content: `<h2>Френч, градиент, втирка</h2><div class="video-block"><iframe src="https://www.youtube.com/embed/example8"></iframe></div>` },
  16: { title: "Тренды 2025", content: `<h2>Молочный, стекло</h2><div class="task-box">Создайте дизайн.</div>` },
  17: { title: "Упражнения для рук", content: `<h2>Набивка руки</h2><p>Рисование линий.</p><div class="video-block"><iframe src="https://www.youtube.com/embed/example9"></iframe></div>` },
  18: { title: "7 ошибок новичка", content: `<h2>Ошибки и решения</h2><ul><li>Перепил → меньше давления</li><li>Поднятие кутикулы → угол 15°</li></ul>` },
  19: { title: "Общение с клиентами", content: `<h2>Сервис класса люкс</h2><p>Карта клиента, этикет.</p><div class="task-box">Составьте 5 фраз.</div>` },
  20: { title: "Продвижение", content: `<h2>Как заявить о себе</h2><p>Портфолио, соцсети.</p><div style="text-align:center;"><i class="fas fa-certificate fa-2x" style="color:#c9aa6f;"></i><h3>Сертификат</h3><button class="quiz-btn" id="generateCertBtn">Получить</button></div>` }
};

// ========== ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ==========
let visitedPages = JSON.parse(localStorage.getItem('nailProgress')) || [];
let currentPage = parseInt(localStorage.getItem('currentCoursePage')) || 0;
let sidebarCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';

// DOM элементы
const teacherPageDiv = document.getElementById('teacherPage');
const courseContainer = document.getElementById('courseContainer');
const startCourseBtn = document.getElementById('startCourseBtnTeacher');
const navContainer = document.getElementById('navContainer');
const contentArea = document.getElementById('contentArea');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const universalToggle = document.getElementById('sidebarToggleUniversal');
const backToTeacherBtn = document.getElementById('backToTeacherBtn');

// ========== ФУНКЦИИ КУРСА ==========
function updateProgress() {
  const total = 21;
  const completed = visitedPages.length;
  const percent = Math.round((completed / total) * 100);
  const fill = document.getElementById('progressFill');
  const percentSpan = document.getElementById('progressPercent');
  if (fill) fill.style.width = percent + '%';
  if (percentSpan) percentSpan.innerText = percent + '%';
  localStorage.setItem('nailProgress', JSON.stringify(visitedPages));
}

function markPageCompleted(pageId) {
  if (!visitedPages.includes(pageId)) {
    visitedPages.push(pageId);
    updateProgress();
  }
}

function renderPage(pageId) {
  const data = pagesData[pageId];
  if (!data) return;
  const pageDiv = document.createElement('div');
  pageDiv.className = 'page active-page fade-up';
  pageDiv.innerHTML = `
    ${data.content}
    <div class="nav-buttons">
      <button class="quiz-btn" id="prevBtn" ${pageId === 0 ? 'disabled' : ''}>← ПРЕДЫДУЩИЙ</button>
      <button class="quiz-btn" id="nextBtn" ${pageId === 20 ? 'disabled' : ''}>СЛЕДУЮЩИЙ →</button>
    </div>
  `;
  contentArea.innerHTML = '';
  contentArea.appendChild(pageDiv);

  document.getElementById('prevBtn')?.addEventListener('click', () => {
    if (currentPage > 0) goToPage(currentPage - 1);
  });
  document.getElementById('nextBtn')?.addEventListener('click', () => {
    if (currentPage < 20) goToPage(currentPage + 1);
  });

  if (pageId === 7) {
    const testBtn = document.getElementById('quizMedBtn');
    if (testBtn) testBtn.onclick = () => alert("Тест: 1) Стерилизация? 2) При грибке? Ответ: сухожар, отказ.");
  }
  if (pageId === 20) {
    const certGen = document.getElementById('generateCertBtn');
    if (certGen) certGen.onclick = () => alert("Сертификат сгенерирован.");
  }

  markPageCompleted(pageId);
  localStorage.setItem('currentCoursePage', currentPage);
}

function goToPage(pageId) {
  if (pageId < 0 || pageId > 20) return;
  currentPage = pageId;
  renderPage(currentPage);
  updateActiveNav();
}

function updateActiveNav() {
  document.querySelectorAll('.nav-item').forEach(item => {
    const p = parseInt(item.dataset.page);
    if (p === currentPage) item.classList.add('active');
    else item.classList.remove('active');
  });
}

function buildNavigation() {
  navContainer.innerHTML = '';
  for (let i = 0; i <= 20; i++) {
    const info = pagesData[i];
    const navItem = document.createElement('div');
    navItem.className = 'nav-item';
    navItem.innerHTML = `<i class="fas ${i===0 ? 'fa-home' : 'fa-book-open'}"></i> ${i}. ${info.title.substring(0, 28)}`;
    navItem.dataset.page = i;
    navItem.addEventListener('click', (e) => {
      e.preventDefault();
      goToPage(i);
      if (window.innerWidth <= 760) closeMobileMenu();
    });
    navContainer.appendChild(navItem);
  }
}

function isMobile() { return window.innerWidth <= 760; }

function applyDesktopSidebarState() {
  if (!isMobile()) {
    if (sidebarCollapsed) sidebar.classList.add('collapsed');
    else sidebar.classList.remove('collapsed');
  }
}

function toggleSidebarUniversal() {
  if (isMobile()) {
    if (sidebar.classList.contains('open-mobile')) closeMobileMenu();
    else openMobileMenu();
  } else {
    sidebarCollapsed = !sidebarCollapsed;
    applyDesktopSidebarState();
    localStorage.setItem('sidebarCollapsed', sidebarCollapsed);
  }
}

function openMobileMenu() {
  sidebar.classList.add('open-mobile');
  overlay.classList.add('open');
}

function closeMobileMenu() {
  sidebar.classList.remove('open-mobile');
  overlay.classList.remove('open');
}

function startCourse() {
  teacherPageDiv.style.display = 'none';
  courseContainer.style.display = 'block';
  buildNavigation();
  applyDesktopSidebarState();
  updateProgress();
  goToPage(currentPage);
}

function showTeacherPage() {
  teacherPageDiv.style.display = 'flex';
  courseContainer.style.display = 'none';
}

// ========== ИНИЦИАЛИЗАЦИЯ ==========
// ========== ИНИЦИАЛИЗАЦИЯ ==========
document.addEventListener('DOMContentLoaded', function() {
  // Показываем страницу преподавателя, курс скрыт
  if (teacherPageDiv) teacherPageDiv.style.display = 'flex';
  if (courseContainer) courseContainer.style.display = 'none';

  // Обработчики событий
  const startBtn = document.getElementById('startCourseBtnTeacher');
  if (startBtn) {
    startBtn.addEventListener('click', startCourse);
    console.log('Кнопка "Начать обучение" подключена');
  } else {
    console.error('Кнопка "Начать обучение" не найдена в DOM');
  }

  const universalToggle = document.getElementById('sidebarToggleUniversal');
  const backToTeacher = document.getElementById('backToTeacherBtn');
  const overlayEl = document.getElementById('overlay');

  if (universalToggle) universalToggle.addEventListener('click', toggleSidebarUniversal);
  if (backToTeacher) backToTeacher.addEventListener('click', showTeacherPage);
  if (overlayEl) overlayEl.addEventListener('click', closeMobileMenu);
});

window.addEventListener('resize', () => {
  if (!isMobile() && sidebar && sidebar.classList.contains('open-mobile')) closeMobileMenu();
  if (!isMobile() && sidebar) applyDesktopSidebarState();
});