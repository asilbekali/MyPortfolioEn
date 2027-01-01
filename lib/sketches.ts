/**
 * Chooses a moving drawing for an experiment by the words in it. No AI and no cost:
 * every drawing has a list of words in English, Uzbek and Russian.
 */
const WORDS = {
  generator: "electric electricity spark shock generator voltage tok elektr uchqun ток электр искр генератор",
  robot: "robot arduino drone sensor wheel dron робот дрон ардуино датчик",
  voices: "voice speech speak audio sound dub dubbing dublyaj music song ovoz nutq musiqa qo‘shiq tovush голос речь звук музык дубляж озвуч",
  face: "face camera video photo image picture vision detect recognition yuz kamera surat rasm лицо лица камер видео фото изображ",
  words: "word text translate translator language llm gpt token writing so‘z matn tarjima til слово слова текст перевод язык",
  neurons: "ai neural neuron brain model models train training learning deep dataset classifier sun’iy neyron intellekt miya o‘qitish нейро интеллект модел обуч мозг",
  chat: "telegram bot chat message messenger chatbot reply xabar suhbat бот чат сообщ телеграм мессендж",
  phone: "app apps mobile phone android ios iphone flutter ilova telefon mobil приложен телефон мобильн",
  web: "website web site browser page frontend landing react sayt brauzer sahifa сайт браузер страниц",
  network: "network internet server api cloud backend request traffic wifi tarmoq server bulut сеть интернет сервер облак запрос",
  chart: "data statistic statistics analytics analyse analyze chart graph predict price prices stock math ma’lumot statistika tahlil grafik matematik данны статист анализ график прогноз математ",
  code: "code coding program algorithm compiler script python javascript terminal kod dastur algoritm код програм алгоритм скрипт",
  rocket: "fast faster speed launch rocket space startup performance tez tezlik raketa kosmos startap быстр скорост ракет космос запуск стартап",
  map: "map location gps route near nearest delivery taxi travel city xarita manzil yo‘l yaqin taksi sayohat карт маршрут рядом доставк такси город",
  money: "money pay payment bank loan finance budget salary coin crypto pul to‘lov bank qarz nasiya деньг оплат платеж банк кредит финанс",
  lock: "security secure password encrypt encryption hack hacker login privacy xavfsizlik parol shifr безопасн парол шифр хакер",
  game: "game games play chess player o‘yin shaxmat o‘ynash игра игры играть шахмат",
  plant: "plant tree farm garden water weather nature green soil o‘simlik daraxt ferma bog‘ suv ob-havo tabiat растен дерев ферм сад вода погод природ",
  flask: "chemistry chemical science physics lab reaction biology kimyo fizika biologiya ilmiy хими физик биолог наук реакц",
  gears: "machine engine motor mechanic mechanical build hardware 3d printer mashina dvigatel mexanik qurilma механи двигател мотор машин принтер",
  bulb: "idea think why question curious light lamp g‘oya savol nega chiroq идея вопрос почему свет ламп",
} as const;

/** "Why" and "fast" fit almost any question, so they win only when nothing else does. */
const WEAK: Partial<Record<keyof typeof WORDS, number>> = { bulb: 0.4, rocket: 0.6, gears: 0.8, flask: 0.8 };

export type SketchName = keyof typeof WORDS;
export const sketchNames = Object.keys(WORDS) as SketchName[];

const plain = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ`´]/g, "'").replace(/ё/g, "е");
const lists = sketchNames.map((name) => [name, plain(WORDS[name]).split(" ")] as const);

/** The best drawing for a text. `seed` keeps the choice the same when no word fits. */
export function chooseSketch(question: string, more: string, seed: string): SketchName {
  const score = new Map<SketchName, number>();
  const read = (text: string, weight: number) => {
    for (const token of new Set(plain(text).match(/[\p{L}\p{N}']+(?:-[\p{L}]+)?/gu) || [])) {
      for (const [name, list] of lists) {
        // Short words must be the same. Longer ones may have an ending: robot, robots, robotni.
        if (list.some((k) => (k.length < 4 ? token === k : token.startsWith(k)))) score.set(name, (score.get(name) || 0) + weight * (WEAK[name] ?? 1));
      }
    }
  };
  read(question, 3);
  read(more, 1);

  const best = [...score].sort((a, b) => b[1] - a[1])[0];
  if (best) return best[0];
  const sum = [...seed].reduce((n, c) => n + c.charCodeAt(0), 0);
  return (["bulb", "flask", "gears"] as const)[sum % 3];
}
