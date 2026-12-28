// Funciones para renderizar componentes

// --- Idioma (ES/EN) ---
let currentLang = 'es';
try { currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'es'; } catch (e) {}

function getData() {
  return PORTFOLIO_DATA[currentLang];
}

// Busca un texto en UI_STRINGS por ruta con puntos, ej: t('nav.about')
function t(path) {
  const parts = path.split('.');
  let node = UI_STRINGS[currentLang];
  for (const part of parts) {
    if (node == null) return path;
    node = node[part];
  }
  return node != null ? node : path;
}

// Aplica las traducciones a todo el texto fijo marcado con data-i18n* en el HTML
function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  document.title = `${getData().name} | ${getData().title}`;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });

  const langLabel = document.getElementById('langToggleLabel');
  if (langLabel) langLabel.textContent = currentLang === 'es' ? 'EN' : 'ES';
}

// Vuelve a renderizar todo el contenido dinámico (datos del portafolio) en el idioma actual
function renderDynamicContent() {
  renderAbout();
  renderExperience();
  renderProjects();
  renderSkills();
  renderEducation();
  renderCertifications();
  renderDemo();
  observeReveals();
}

function setupLangToggle() {
  applyStaticTranslations();

  const toggle = document.getElementById('langToggle');
  toggle.addEventListener('click', () => {
    currentLang = currentLang === 'es' ? 'en' : 'es';
    try { localStorage.setItem('lang', currentLang); } catch (e) {}

    applyStaticTranslations();
    renderDynamicContent();
    resetAIAssistant();
  });
}

// Pequeño helper para armar nodos sin repetir createElement
function el(tag, className, html) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (html != null) node.innerHTML = html;
  return node;
}

function esc(text) {
  const d = document.createElement('div');
  d.textContent = text;
  return d.innerHTML;
}

// --- Revelado al scroll (escalonado) ---
let revealObserver = null;

function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.rv').forEach(n => n.classList.add('in'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  }
  document.querySelectorAll('.rv:not(.in)').forEach(n => revealObserver.observe(n));
}

// Respaldo: si el observer no llegó a disparar (scroll muy rápido o salto de ancla), revela lo ya visible o superado
function revealPassed() {
  const limit = window.innerHeight * 0.95;
  document.querySelectorAll('.rv:not(.in)').forEach(n => {
    if (n.getBoundingClientRect().top < limit) n.classList.add('in');
  });
}
window.addEventListener('scroll', () => requestAnimationFrame(revealPassed), { passive: true });
setInterval(revealPassed, 500);

// --- Demo: una fila por producto ---
// La misma idea en los dos motores: Snowflake filtra la función de ventana con
// QUALIFY; PostgreSQL no tiene QUALIFY y lo resuelve con DISTINCT ON.
const DEMO_QUERIES = {
  snowflake: `<b>SELECT</b> *
<b>FROM</b> productos
<b>QUALIFY</b> <b>ROW_NUMBER</b>() <b>OVER</b> (
  <b>PARTITION BY</b> sku
  <b>ORDER BY</b> updated_at <b>DESC</b>
) = 1;`,
  postgres: `<b>SELECT DISTINCT ON</b> (sku) *
<b>FROM</b> productos
<b>ORDER BY</b>
  sku,
  updated_at <b>DESC</b>;`
};

const DEMO_ROWS = [
  { sku: 'SKU-1001', es: 'Zapatilla Runner', en: 'Runner shoe', updated: '2026-01-12' },
  { sku: 'SKU-1001', es: 'Zapatilla Runner', en: 'Runner shoe', updated: '2026-02-20' },
  { sku: 'SKU-1003', es: 'Campera Térmica', en: 'Thermal jacket', updated: '2026-01-15' },
  { sku: 'SKU-1002', es: 'Mochila Urbana', en: 'City backpack', updated: '2026-02-18' },
  { sku: 'SKU-1001', es: 'Zapatilla Runner', en: 'Runner shoe', updated: '2026-02-03' },
  { sku: 'SKU-1003', es: 'Campera Térmica', en: 'Thermal jacket', updated: '2026-02-19' },
  { sku: 'SKU-1004', es: 'Gorra Trucker', en: 'Trucker cap', updated: '2026-02-17' },
  { sku: 'SKU-1002', es: 'Mochila Urbana', en: 'City backpack', updated: '2026-01-29' },
  { sku: 'SKU-1005', es: 'Botella Inox', en: 'Steel bottle', updated: '2026-02-11' },
  { sku: 'SKU-1006', es: 'Remera Algodón', en: 'Cotton tee', updated: '2026-02-14' },
  { sku: 'SKU-1004', es: 'Gorra Trucker', en: 'Trucker cap', updated: '2026-01-30' },
  { sku: 'SKU-1007', es: 'Short Deportivo', en: 'Sport shorts', updated: '2026-02-09' }
];

// Equivale a ROW_NUMBER() OVER (PARTITION BY sku ORDER BY updated_at DESC)
function rowNumber(row) {
  return 1 + DEMO_ROWS.filter(r => r.sku === row.sku && r.updated > row.updated).length;
}

let demoRunning = false;
let demoTimers = [];

function setDemoCounts(unique, removed) {
  document.getElementById('demoTotal').textContent = DEMO_ROWS.length;
  document.getElementById('demoUnique').textContent = unique;
  document.getElementById('demoRemoved').textContent = removed;
}

function renderDemo() {
  demoTimers.forEach(clearTimeout);
  demoTimers = [];
  demoRunning = false;

  const body = document.getElementById('demoBody');
  body.innerHTML = '';
  DEMO_ROWS.forEach(row => {
    const rn = rowNumber(row);
    const tr = document.createElement('tr');
    if (rn > 1) tr.className = 'is-dup';
    tr.innerHTML = `<td>${row.sku}</td><td>${row[currentLang]}</td><td>${row.updated}</td><td>${rn}</td>`;
    body.appendChild(tr);
  });

  setDemoCounts('–', '–');
  document.getElementById('demoDone').textContent = '';
  const run = document.getElementById('demoRun');
  run.hidden = false;
  run.disabled = false;
  run.textContent = t('demo.run');
  document.getElementById('demoReset').hidden = true;
}

function runDemo() {
  if (demoRunning) return;
  demoRunning = true;

  const run = document.getElementById('demoRun');
  run.disabled = true;
  run.textContent = t('demo.running');

  const rows = Array.from(document.querySelectorAll('#demoBody tr'));
  const step = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 90;
  let removed = 0;
  setDemoCounts(DEMO_ROWS.length, 0);

  // Primero se marcan los duplicados, después salen todos juntos
  rows.forEach((tr, i) => {
    demoTimers.push(setTimeout(() => {
      if (!tr.classList.contains('is-dup')) return;
      tr.classList.add('gone');
      removed++;
      setDemoCounts(DEMO_ROWS.length - removed, removed);
    }, i * step));
  });

  demoTimers.push(setTimeout(() => {
    rows.forEach(tr => { if (tr.classList.contains('gone')) tr.hidden = true; });
    demoRunning = false;
    document.getElementById('demoDone').textContent = t('demo.done');
    const reset = document.getElementById('demoReset');
    const hadFocus = document.activeElement === run || document.activeElement === document.body;
    run.hidden = true;
    reset.hidden = false;
    if (hadFocus) reset.focus({ preventScroll: true });
  }, rows.length * step + (step ? 500 : 0)));
}

function setupDemo() {
  const code = document.getElementById('demoCode');
  const tabs = document.querySelectorAll('[data-engine]');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(other => other.setAttribute('aria-pressed', String(other === tab)));
    code.innerHTML = DEMO_QUERIES[tab.dataset.engine];
    renderDemo();
  }));
  code.innerHTML = DEMO_QUERIES.snowflake;

  document.getElementById('demoRun').addEventListener('click', runDemo);
  document.getElementById('demoReset').addEventListener('click', () => {
    renderDemo();
    document.getElementById('demoRun').focus({ preventScroll: true });
  });
  renderDemo();
}

// --- Contenido ---
function renderAbout() {
  document.getElementById('aboutContent').innerHTML =
    getData().about.split('\n\n').map(p => `<p>${esc(p)}</p>`).join('');
}

function renderExperience() {
  document.getElementById('experienceContainer').innerHTML = getData().experience.map(exp => `
    <article class="job rv">
      <div>
        <h3 class="h3">${esc(exp.company)}</h3>
        <p>${esc(exp.role)}</p>
        <p class="dim">${esc(exp.period)}</p>
      </div>
      <div>
        <ul class="job-bullets">${exp.bullets.map(b => `<li>${esc(b)}</li>`).join('')}</ul>
        <p class="stack">${exp.skills.map(esc).join(', ')}</p>
      </div>
    </article>`).join('');
}

// Con capturas: imagen grande. El primero va destacado; el resto de a pares.
// Los demás van en filas: texto, y captura al costado si hay.
const SHOWN_LARGE = 3;

function renderProjects() {
  const container = document.getElementById('projectsContainer');
  container.innerHTML = '';

  getData().projects.forEach((project, i) => {
    const large = i < SHOWN_LARGE;
    const picture = project.images.length > 0;
    const label = `${t('project.gallery')}: ${project.name}`;
    const card = el('article', `rv project ${large ? (i === 0 ? 'project-lead' : 'project-half') : `project-row${picture ? ' has-picture' : ''}`}`);
    card.innerHTML = `
      ${picture ? `<button type="button" class="project-media" data-gallery aria-label="${esc(label)}">
        <img src="${project.images[0]}" alt="" width="1440" height="900" ${i ? 'loading="lazy"' : ''}>
      </button>` : ''}
      <div class="project-body">
        <h3 class="h3">${esc(project.name)}</h3>
        <div>
          <p>${esc(project.description)}</p>
          ${project.points ? `<ul class="points">${project.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
          <p class="stack">${project.stack.map(esc).join(', ')}</p>
          ${project.images.length ? `<button type="button" class="link" data-gallery aria-label="${esc(label)}">${esc(t('project.gallery'))}</button>` : ''}
        </div>
      </div>`;
    card.querySelectorAll('[data-gallery]').forEach(b => b.addEventListener('click', () => openProjectModal(project)));
    container.appendChild(card);
  });
}

function renderSkills() {
  document.getElementById('skillsContainer').innerHTML = getData().skills.map(g => `
    <div class="skill rv">
      <h3>${esc(g.category)}</h3>
      <p>${g.items.map(esc).join(', ')}</p>
    </div>`).join('');
}

function renderEducation() {
  document.getElementById('educationContainer').innerHTML = getData().education.map(edu => `
    <li class="rv">
      <h3>${esc(edu.degree)}</h3>
      <p class="dim">${esc(edu.institution)}</p>
      <p class="dim">${esc(edu.date)}</p>
    </li>`).join('');
}

function renderCertifications() {
  document.getElementById('certificationsContainer').innerHTML = getData().certifications.map(cert => `
    <li class="rv">
      <h3>${esc(cert.title)}</h3>
      <p class="dim">${esc(cert.issuer)}, ${esc(cert.date)}</p>
      <a class="link" href="${cert.url}" target="_blank" rel="noopener" aria-label="${esc(t('cert.view'))}: ${esc(cert.title)}">${esc(t('cert.view'))}</a>
    </li>`).join('');
}

// --- Modal de galería de proyectos ---
const projectModalState = { images: [], index: 0, zoomed: false, opener: null };

function openProjectModal(project) {
  projectModalState.images = Array.isArray(project.images) ? project.images : [];
  projectModalState.index = 0;
  projectModalState.opener = document.activeElement;

  document.getElementById('projectModalTitle').textContent = project.name;
  setProjectModalZoom(false);
  updateProjectModalView();

  document.getElementById('projectModal').classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('projectModalClose').focus();
}

function closeProjectModal() {
  document.getElementById('projectModal').classList.remove('open');
  document.body.style.overflow = '';
  setProjectModalZoom(false);
  if (projectModalState.opener) projectModalState.opener.focus();
}

// Alterna entre la imagen ajustada al modal y su tamaño real (con scroll)
function setProjectModalZoom(zoomed) {
  projectModalState.zoomed = zoomed;
  document.getElementById('projectModalDialog').classList.toggle('zoomed', zoomed);
  const wrapper = document.getElementById('projectModalImageWrapper');
  wrapper.scrollTop = 0;
  wrapper.scrollLeft = 0;
}

function updateProjectModalView() {
  const { images, index } = projectModalState;
  const title = document.getElementById('projectModalTitle').textContent;
  const img = document.getElementById('projectModalImage');
  const placeholder = document.getElementById('projectModalPlaceholder');

  if (images.length > 0) {
    img.src = images[index];
    img.alt = title;
    img.style.display = 'block';
    placeholder.style.display = 'none';
  } else {
    img.style.display = 'none';
    placeholder.style.display = 'block';
  }

  const multi = images.length > 1;
  document.getElementById('projectModalCounter').textContent = multi ? `${index + 1} / ${images.length}` : '';
  document.getElementById('projectModalPrev').classList.toggle('show', multi);
  document.getElementById('projectModalNext').classList.toggle('show', multi);
}

function setupProjectModal() {
  const modal = document.getElementById('projectModal');

  document.getElementById('projectModalClose').addEventListener('click', closeProjectModal);

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.getElementById('projectModalImage').addEventListener('click', (e) => {
    e.stopPropagation();
    setProjectModalZoom(!projectModalState.zoomed);
  });

  const move = (dir) => {
    const { images } = projectModalState;
    if (images.length < 2) return;
    projectModalState.index = (projectModalState.index + dir + images.length) % images.length;
    setProjectModalZoom(false);
    updateProjectModalView();
  };
  document.getElementById('projectModalPrev').addEventListener('click', () => move(-1));
  document.getElementById('projectModalNext').addEventListener('click', () => move(1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeProjectModal();
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
}

// --- Copiar email (respaldo por si el navegador no tiene un cliente de correo configurado) ---
function setupEmailCopy() {
  document.querySelectorAll('.email-copy-btn').forEach(btn => {
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email;
      if (!email || !navigator.clipboard) return;

      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        return;
      }

      const tooltip = document.createElement('span');
      tooltip.textContent = t('emailCopied');
      tooltip.className = 'copied';
      btn.appendChild(tooltip);
      setTimeout(() => tooltip.remove(), 1500);
    });
  });
}

// --- Modo claro / oscuro ---
function setupThemeToggle() {
  document.getElementById('themeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
  });
}

// Función para manejar el Asistente Virtual
function setupAIAssistant() {
  const form = document.getElementById('aiForm');
  const input = document.getElementById('aiInput');

  addAIMessage('assistant', t('ai.welcome'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const message = input.value.trim();
    if (!message) return;

    const chatContainer = document.getElementById('aiChat');

    addAIMessage('user', message);
    input.value = '';

    const loadingDiv = el('div', 'typing', t('ai.thinking'));
    chatContainer.appendChild(loadingDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, lang: currentLang })
      });

      const data = await response.json();

      loadingDiv.remove();
      addAIMessage('assistant', response.ok ? data.response : (data.error || t('ai.connectionError')));
    } catch (error) {
      console.error('Error:', error);
      loadingDiv.remove();
      addAIMessage('assistant', t('ai.connectionError'));
    }

    chatContainer.scrollTop = chatContainer.scrollHeight;
  });
}

// Limpia el chat y vuelve a mostrar el saludo inicial en el idioma actual (al cambiar de idioma)
function resetAIAssistant() {
  document.getElementById('aiChat').innerHTML = '';
  addAIMessage('assistant', t('ai.welcome'));
}

// Escapa HTML antes de insertarlo como texto en el chat (evita self-XSS vía input del usuario)
function escapeHtml(text) {
  return esc(text);
}

// Función auxiliar para agregar mensajes al chat
function addAIMessage(type, text) {
  const chatContainer = document.getElementById('aiChat');
  const isUser = type === 'user';
  const msg = el('div', `msg ${isUser ? 'user' : 'bot'}`);
  msg.innerHTML = `<small>${isUser ? t('ai.you') : t('ai.assistant')}</small><p>${escapeHtml(text)}</p>`;
  chatContainer.appendChild(msg);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}
