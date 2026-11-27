'use strict';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const img = (id, alt, w) => `<img src="${U(id, w)}" alt="${alt}" loading="lazy" onerror="this.style.display='none'">`;

/* ---------- Данные ---------- */
const P = {
  hosp: '1586773860418-d37222d8fce3', corr: '1519494026892-80bbd2d6fd0d', lab: '1579684385127-1ef15d508118',
  doc1: '1576091160399-112ba8d25d1d', surg: '1551076805-e1869033e561', room: '1516549655169-df83a0774514',
  bld: '1538108149393-fbbd81895907', team: '1581595220892-b0739db3ba8c'
};
const deps = [
  ['Кардиология', 'Диагностика и лечение заболеваний сердца и сосудов.', P.doc1],
  ['Неврология', 'Лечение заболеваний нервной системы, мигрени и инсультов.', P.team],
  ['Педиатрия', 'Медицинская помощь детям с рождения до 18 лет.', P.room],
  ['Ортопедия', 'Лечение суставов, костей и позвоночника.', P.surg],
  ['Хирургия', 'Современные малоинвазивные и роботизированные операции.', P.surg],
  ['Онкология', 'Раннее выявление и комплексное лечение онкозаболеваний.', P.lab],
  ['Офтальмология', 'Диагностика и коррекция зрения, лечение заболеваний глаз.', P.team],
  ['Стоматология', 'Лечение, протезирование и профилактика для всей семьи.', P.room],
  ['Диагностический центр', 'МРТ, КТ, УЗИ и лабораторные исследования.', P.bld],
  ['Реабилитация', 'Восстановление после травм, операций и болезней.', P.corr]
];
const doctors = [
  ['Алексей Миронов', 'Кардиология', 'Главный врач · кардиолог', 22, 'Руководит медицинской командой MedNova, специализируется на сердечно-сосудистых заболеваниях и профилактике.', '1612349317150-e413f6a5b16d'],
  ['Елена Волкова', 'Неврология', 'Заведующая отделением неврологии', 16, 'Диагностика и лечение заболеваний нервной системы, мигрени и нарушений сна.', '1559839734-2b71ea197ec2'],
  ['Тимур Рахимов', 'Ортопедия', 'Ортопед-хирург', 18, 'Травматология, восстановление суставов и современная ортопедия, работа со спортсменами.', '1622253692010-333f2da6031d'],
  ['София Каримова', 'Педиатрия', 'Врач-педиатр', 14, 'Наблюдает детей с рождения, помогает родителям выстроить спокойный и понятный уход.', '1594824476967-48c8b964273f'],
  ['Даниэль Хасанов', 'Хирургия', 'Хирург', 19, 'Выполняет плановые и высокотехнологичные операции, включая малоинвазивные методики.', '1537368910025-700350fe46c7'],
  ['Малика Юсупова', 'Офтальмология', 'Офтальмолог', 12, 'Диагностика зрения, лечение заболеваний глаз и подбор коррекции для детей и взрослых.', '1651008376811-b90baee60c1f']
];
const gallery = [['Фасад больницы', P.hosp], ['Главный вход', P.bld], ['Регистратура', P.corr], ['Палаты пациентов', P.room],
  ['Операционные', P.surg], ['Диагностические кабинеты', P.lab], ['Лаборатория', P.lab], ['Кабинеты врачей', P.doc1], ['Территория больницы', P.hosp]];
const tech = [['МРТ', 'Высокоточная визуализация мягких тканей.', P.bld], ['Компьютерная томография', 'Быстрая диагностика с низкой дозой облучения.', P.corr],
  ['Современные лаборатории', 'Широкий спектр анализов в одном месте.', P.lab], ['Роботизированная хирургия', 'Малоинвазивные операции с высокой точностью.', P.surg],
  ['Цифровая диагностика', 'Электронные карты и дистанционные консультации.', P.team]];
const history = [['2012', 'Основание', 'Молодые врачи и исследователи открывают MedNova в Ташкенте.', P.hosp],
  ['2016', 'Диагностический центр', 'Открыт собственный центр современной диагностики.', P.bld],
  ['2020', 'Высокотехнологичная хирургия', 'Появилось отделение хирургии с современным оборудованием.', P.surg],
  ['2024', 'Цифровая запись', 'Запущены онлайн-запись и дистанционные консультации.', P.team],
  ['Сегодня', 'Многопрофильный центр', '350 мест, 500+ сотрудников и 25 направлений помощи.', P.hosp]];
const reviews = [['Дильноза А.', 'Спокойная атмосфера и внимательный персонал. Все объяснили понятно и без спешки.'],
  ['Сергей П.', 'Обследование прошло быстро, результаты были готовы в тот же день.'],
  ['Азиз Р.', 'Удобная запись и вежливые администраторы. Чувствуется забота о пациенте.'],
  ['Наталья К.', 'Ребенку было комфортно, врач нашел подход и не напугал процедурами.']];

/* ---------- Рендер ---------- */
$('#timeline').innerHTML = history.map(([y, t, d, i]) => `<div class="tl reveal"><div class="card"><div class="ph">${img(i, t, 600)}</div><div class="cb"><h3>${y}</h3><b>${t}</b><p>${d}</p></div></div></div>`).join('');
$('#depGrid').innerHTML = deps.map(([t, d, i]) => `<article class="card reveal"><div class="ph">${img(i, t, 600)}</div><div class="cb"><h3>${t}</h3><p>${d}</p><button class="link" data-dep="${t}">Подробнее →</button></div></article>`).join('');
$('#galGrid').innerHTML = gallery.map(([t, i], n) => `<figure class="gi reveal" data-full="${U(i, 1600)}">${img(i, t, 700 + n * 10)}<span>${t}</span></figure>`).join('');
$('#techGrid').innerHTML = tech.map(([t, d, i]) => `<article class="card reveal"><div class="ph">${img(i, t, 600)}</div><div class="cb"><h3>${t}</h3><p>${d}</p></div></article>`).join('');

const specs = ['Все', ...new Set(doctors.map(d => d[1]))];
$('#filters').innerHTML = specs.map((s, i) => `<button class="${i ? '' : 'on'}" data-f="${s}">${s}</button>`).join('');
function renderDocs(f = 'Все') {
  $('#docGrid').innerHTML = doctors.filter(d => f === 'Все' || d[1] === f).map(d => `<article class="card reveal in"><div class="ph">${img(d[5], d[0], 600)}</div><div class="cb"><span class="exp">Стаж ${d[3]} лет</span><h3>${d[0]}</h3><b>${d[2]}</b><p>${d[4]}</p><button class="link" data-doc="${d[0]}">Записаться на прием →</button></div></article>`).join('');
}
renderDocs();
$('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; $$('#filters button').forEach(x => x.classList.toggle('on', x === b)); renderDocs(b.dataset.f); });

/* Форма: списки */
const form = $('#form');
form.dep.innerHTML = '<option value="">Выберите отделение</option>' + deps.map(d => `<option>${d[0]}</option>`).join('');
form.doc.innerHTML = '<option value="">Выберите врача</option>' + doctors.map(d => `<option>${d[0]} — ${d[1]}</option>`).join('');
form.date.min = new Date().toISOString().split('T')[0];
document.addEventListener('click', e => {
  const b = e.target.closest('[data-dep],[data-doc]'); if (!b) return;
  if (b.dataset.dep) form.dep.value = b.dataset.dep;
  if (b.dataset.doc) { const d = doctors.find(x => x[0] === b.dataset.doc); form.doc.value = `${d[0]} — ${d[1]}`; form.dep.value = d[1]; }
  $('#booking').scrollIntoView({ behavior: 'smooth' });
});

/* Валидация */
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t.h); t.h = setTimeout(() => t.classList.remove('show'), 5000); }
form.addEventListener('submit', e => {
  e.preventDefault();
  const rules = { name: v => v.trim().length >= 2 || 'Введите имя (минимум 2 символа)', phone: v => /^\+?[\d\s()-]{9,}$/.test(v.trim()) || 'Введите корректный номер телефона',
    dep: v => !!v || 'Выберите отделение', doc: v => !!v || 'Выберите врача', date: v => !!v || 'Выберите дату' };
  let ok = true;
  Object.entries(rules).forEach(([k, fn]) => { const el = form[k], r = fn(el.value), l = el.parentElement; l.classList.toggle('err', r !== true); $('em', l).textContent = r === true ? '' : r; if (r !== true) ok = false; });
  if (!ok) return;
  toast('Спасибо! Ваша заявка успешно отправлена. Наш администратор свяжется с вами. (Демо-версия: данные никуда не передаются.)');
  form.reset();
});

/* Отзывы */
let cur = 0, timer;
$('#dots').innerHTML = reviews.map((_, i) => `<i data-i="${i}"></i>`).join('');
function show(i) {
  cur = (i + reviews.length) % reviews.length; const s = $('#slide'); s.style.opacity = 0;
  setTimeout(() => { s.innerHTML = `<div class="stars">★★★★★</div>“${reviews[cur][1]}”<small>— ${reviews[cur][0]} · демонстрационный отзыв</small>`; s.style.opacity = 1; }, 250);
  $$('#dots i').forEach((d, n) => d.classList.toggle('on', n === cur));
}
const auto = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 6000); };
$('#prev').onclick = () => { show(cur - 1); auto(); }; $('#next').onclick = () => { show(cur + 1); auto(); };
$('#dots').onclick = e => { if (e.target.dataset.i) { show(+e.target.dataset.i); auto(); } };
show(0); auto();

/* Lightbox */
$('#galGrid').addEventListener('click', e => { const f = e.target.closest('.gi'); if (!f) return; $('#lb img').src = f.dataset.full; $('#lb').classList.add('open'); });
const closeLb = () => $('#lb').classList.remove('open');
$('#lb').onclick = e => { if (e.target.id !== 'lb' && e.target.id !== 'lbx') return; closeLb(); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

/* ---------- Анимации ---------- */
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));

function count(el) {
  const n = +el.dataset.n, plus = el.dataset.plus ? '+' : '';
  if (reduce) { el.textContent = n + plus; return; }
  let t0; const step = t => { t0 ??= t; const p = Math.min((t - t0) / 1600, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + (p === 1 ? plus : ''); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { $$('[data-n]', e.target).forEach(count); cio.disconnect(); } }), { threshold: .4 });
cio.observe($('.stats'));

const nav = $('#nav'), topBtn = $('#top'), bg = $('#heroBg');
addEventListener('scroll', () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  $('#progress').style.width = (y / h * 100) + '%';
  nav.classList.toggle('solid', y > 60); topBtn.classList.toggle('show', y > 600);
  if (!reduce && y < innerHeight) bg.style.transform = `translateY(${y * .3}px)`;
}, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });

/* Мобильное меню */
const menu = $('#menu'), burger = $('#burger');
burger.onclick = () => menu.classList.toggle('open');
menu.onclick = e => { if (e.target.tagName === 'A') menu.classList.remove('open'); };

/* ---------- Языки ---------- */
const i18n = {
  ru: {},
  en: { nav_about: 'About', nav_dep: 'Departments', nav_doc: 'Doctors', nav_gal: 'Gallery', nav_tech: 'Technology', nav_con: 'Contacts', book: 'Book an appointment', specs: 'Our specialists',
    h1: 'Your health is our greatest value', sub: 'MedNova combines modern medical technology, experienced specialists and a personal approach to every patient.',
    s1: 'years of experience', s2: 'staff members', s3: 'medical fields', s4: 'patient beds', t_about: 'MedNova story', t_dep: 'Medical departments', t_doc: 'Our doctors',
    t_gal: 'Hospital gallery', t_tech: 'Modern technology', t_rev: 'Patient reviews', t_book: 'Book an appointment', t_con: 'Contacts', demo_names: 'All names and bios are fictional' },
  uz: { nav_about: 'Biz haqimizda', nav_dep: "Bo'limlar", nav_doc: 'Shifokorlar', nav_gal: 'Galereya', nav_tech: 'Texnologiyalar', nav_con: 'Aloqa', book: 'Qabulga yozilish', specs: 'Mutaxassislarimiz',
    h1: 'Sizning salomatligingiz — bizning asosiy qadriyatimiz', sub: "MedNova zamonaviy tibbiy texnologiyalar, tajribali mutaxassislar va har bir bemorga individual yondashuvni birlashtiradi.",
    s1: 'yillik tibbiy tajriba', s2: 'xodim', s3: "tibbiy yo'nalish", s4: "bemor o'rni", t_about: 'MedNova tarixi', t_dep: "Tibbiy bo'limlar", t_doc: 'Bizning shifokorlar',
    t_gal: 'Shifoxona galereyasi', t_tech: 'Zamonaviy texnologiyalar', t_rev: 'Bemorlar fikri', t_book: 'Qabulga yozilish', t_con: 'Aloqa', demo_names: "Barcha ismlar va biografiyalar to'qima" }
};
const ruBase = {}; $$('[data-i18n]').forEach(el => ruBase[el.dataset.i18n] = el.textContent);
$('#lang').onchange = e => {
  const l = e.target.value; document.documentElement.lang = l;
  $$('[data-i18n]').forEach(el => { const k = el.dataset.i18n; el.textContent = (i18n[l] && i18n[l][k]) || ruBase[k]; });
};
