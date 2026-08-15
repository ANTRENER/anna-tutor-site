// Все текстовые данные лендинга — правятся здесь.

export const TELEGRAM = 'https://t.me/arndttt'
export const TELEGRAM_HANDLE = '@arndttt'

export const studentServices = [
  {
    service: 'Курсовая / Дипломная работа',
    includes:
      'Полный текст по вашему плану, расчёт уникальности, форматирование по ГОСТ, список литературы',
    term: 'от 7 дней',
  },
  {
    service: 'Научная статья / ВКР',
    includes:
      'Глубокий анализ, статистика (SPSS/Excel), правильное оформление ссылок',
    term: 'от 10 дней',
  },
  {
    service: 'Презентация к защите',
    includes:
      '10–15 слайдов с инфографикой, графиками, анимацией — под вашу речь',
    term: 'от 2 дней',
  },
  {
    service: 'Защитная речь / Доклад',
    includes:
      'Готовый текст для устного выступления, с акцентами и таймингом',
    term: 'от 2 дней',
  },
]

export const tutorServices = [
  {
    service: 'Методические материалы',
    desc: 'Планы уроков, рабочие листы, карточки для запоминания',
  },
  {
    service: 'Презентации к занятиям',
    desc: 'От 10 слайдов — с визуализацией правил, схем, примеров',
  },
  {
    service: 'Тесты и квизы',
    desc: 'В формате PDF, Google Forms или интерактивных платформ',
  },
]

export const studentPrices = [
  { service: 'Курсовая (30–40 стр.)', price: 'от 10 000 ₽' },
  { service: 'Диплом (60–80 стр.)', price: 'от 20 000 ₽' },
  { service: 'Презентация к защите (10 слайдов)', price: 'от 2500 ₽' },
  { service: 'Защитная речь (1–2 стр.)', price: 'от 2000 ₽' },
  {
    service: 'Комбо: диплом + презентация + речь',
    price: 'от 23 000 ₽',
    note: '20 000 + 2500 + 2000 = 24 500 ₽ · выгода 1500 ₽',
    highlight: true,
  },
]

export const tutorPrices = [
  { service: 'Презентация к уроку (10 слайдов)', price: 'от 1200 ₽' },
  { service: 'Тест + рабочий лист (комплект)', price: 'от 800 ₽' },
  {
    service: 'Абонемент на месяц (4 урока в комплекте)',
    price: '5000 ₽',
    note: 'вместо 6400 ₽',
    highlight: true,
  },
]

export const portfolio = [
  {
    tag: 'Диплом',
    title: 'Диплом по экономике',
    caption: 'Уникальность 93%, оценка 5',
    images: ['/portfolio/diploma-1.jpg', '/portfolio/diploma-2.jpg'],
  },
  {
    tag: 'Презентация',
    title: 'Презентация к диплому',
    caption: 'Слайды с графиками и инфографикой под защиту',
    images: ['/portfolio/presentation-diploma.jpg'],
  },
  {
    tag: 'Речь',
    title: 'Речь к защите диплома',
    caption: 'Готовый текст выступления — с акцентами и таймингом',
    images: ['/portfolio/speech.jpg'],
  },
  {
    tag: 'Проверка',
    title: 'Проверка на уникальность и ИИ',
    caption: 'Исправляю работы так, чтобы было 0% ИИ и высокая оригинальность',
    images: ['/portfolio/check-report.jpg'],
    review: '/portfolio/review.jpg',
  },
  {
    tag: 'Презентация',
    title: 'Презентация для репетитора по биологии',
    caption: 'Красочные слайды с визуализацией правил и схем',
    images: ['/portfolio/biology-1.jpg', '/portfolio/biology-2.jpg'],
  },
]
