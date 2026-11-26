export type ProjectI18n = { en: string; ru: string };

export type Project = {
  id: string;
  num: string;
  title: ProjectI18n;
  tag: ProjectI18n;
  desc: ProjectI18n;
  year: number;
  accent: string;
  glyph: string;
  /**
   * A real picture of the project, one per language.
   *
   * Only the live projects have one. The rest keep the drawn phone mock, and
   * the difference is the point: a project still being worked on shows its own
   * face, a dormant one shows a schematic.
   */
  cover?: ProjectI18n;
  /** One link for both languages, or one per language (a book with an edition in each). */
  url: string | ProjectI18n;
  status: ProjectI18n;
  platforms: string;
  /** What it is built with. A book has none, and its card skips the row. */
  stack?: string;
};

export const projects: Project[] = [
  {
    id: "reading-marcus",
    num: "I",
    title: { en: "Reading Marcus Aurelius", ru: "Читая Марка Аврелия" },
    tag: { en: "Book", ru: "Книга" },
    desc: {
      en: "A book on reading the Meditations as spiritual exercises: the complete text in George Long's translation with commentary on 107 key passages.",
      ru: "Книга о том, как читать «Размышления» как духовные упражнения: полный текст в переводе Роговина и комментарий к ста ключевым фрагментам.",
    },
    year: 2026,
    accent: "#8a3b24",
    glyph: "MA",
    cover: {
      en: "/images/projects/reading-marcus-en.png",
      ru: "/images/projects/reading-marcus.png",
    },
    url: {
      en: "https://readaurelius.org/reading-marcus",
      ru: "https://readaurelius.org/ru", // страница книги на русском появится после выхода в Ridero
    },
    status: { en: "Available", ru: "Скоро" },
    platforms: "Kindle, paperback, EPUB, FB2",
  },
  {
    id: "prayers",
    num: "II",
    title: { en: "Antique Prayers", ru: "Античные молитвы" },
    tag: { en: "Reading app", ru: "Приложение" },
    desc: {
      en: "A collection of prayers from antiquity — Greek, Roman — arranged for daily contemplation.",
      ru: "Собрание античных молитв — греческих, римских — исследование и практика молитв.",
    },
    year: 2026,
    accent: "#5d6b3a",
    glyph: "✧",
    cover: {
      en: "/images/projects/prayers-en.png",
      ru: "/images/projects/prayers-ru.png",
    },
    url: "https://ancientprayers.org/",
    status: { en: "Shipping", ru: "Готово" },
    platforms: "Web",
    stack: "Next.js",
  },
  {
    id: "aurelius",
    num: "III",
    title: { en: "Aurelius Archive", ru: "Архив Марка Аврелия" },
    tag: { en: "Web archive", ru: "Веб-архив" },
    desc: {
      en: "Every surviving text of Marcus Aurelius gathered in one place — Meditations, letters, speeches.",
      ru: "Все сохранившиеся тексты Марка Аврелия — Размышления, письма, речи.",
    },
    year: 2026,
    accent: "#6b4a2a",
    glyph: "AVR",
    cover: {
      en: "/images/projects/aurelius-en.png",
      ru: "/images/projects/aurelius-ru.png",
    },
    url: "https://readaurelius.org",
    status: { en: "Shipping", ru: "Готово" },
    platforms: "Web",
    stack: "Astro",
  },
  {
    id: "meditations",
    num: "IV",
    title: { en: "Meditations Reader", ru: "Чтение Марка Аврелия" },
    tag: { en: "Reading app", ru: "Приложение" },
    desc: {
      en: "A focused reader for the Meditations of Marcus Aurelius — chapter-by-chapter, with daily passage and bookmarks.",
      ru: "Приложение для чтения «Размышлений» Марка Аврелия — в разных переводах.",
    },
    year: 2025,
    accent: "#8b1e1e",
    glyph: "M·A",
    url: "https://markus-app.vercel.app/",
    status: { en: "In progress", ru: "В работе" },
    platforms: "Android, Web",
    stack: "React Native",
  },
  {
    id: "stoics",
    num: "V",
    title: { en: "Stoic Quotes", ru: "Цитаты стоиков" },
    tag: { en: "Mobile app", ru: "Приложение" },
    desc: {
      en: "Daily quote from the great stoics — Aurelius, Seneca, Epictetus. Shuffle, save, share.",
      ru: "Ежедневная цитата от стоиков — Марка Аврелия, Сенеки, Эпиктета.",
    },
    year: 2024,
    accent: "#c9a961",
    glyph: "STOA",
    url: "https://stoic-app-xi.vercel.app/",
    status: { en: "In progress", ru: "В работе" },
    platforms: "Android, Web",
    stack: "React Native",
  },
];

export type WorkshopItem = { title: ProjectI18n; when: string };

export const workshop: WorkshopItem[] = [
  { title: { en: "A pocket Plutarch", ru: "Карманный Плутарх" }, when: "2026·I" },
  { title: { en: "Greek/Latin parallel reader", ru: "Греко-латинский параллельный чтец" }, when: "2026·II" },
  { title: { en: "Liturgy of the hours, simplified", ru: "Литургия часов, упрощённая" }, when: "2026·III" },
];

/** The project's link in the given language. */
export const projectUrl = (p: Project, lang: "en" | "ru"): string =>
  typeof p.url === "string" ? p.url : p.url[lang];
