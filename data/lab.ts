import { l } from "@/lib/lang";
import type { Experiment } from "@/lib/library";

/** What the Lab shows until you save something in /admin. After that, /admin is the place to change it. */
export const experiments: Experiment[] = [
  {
    id: "shock",
    sketch: "generator",
    question: l("What happens if I spin this?", "Buni aylantirsam nima bo‘ladi?", "Что будет, если это покрутить?"),
    tried: l(
      "I took my grandfather’s lab equipment up to the roof and spun a small generator.",
      "Bobomning laboratoriya jihozlarini tomga olib chiqib, kichik generatorni aylantirdim.",
      "Я унёс лабораторные приборы деда на крышу и раскрутил маленький генератор.",
    ),
    happened: l(
      "A painful shock. My grandfather explained it step by step, like an algorithm.",
      "Og‘riqli tok zarbasi. Bobom buni algoritmdek, qadam-baqadam tushuntirdi.",
      "Больно ударило током. Дед объяснил это шаг за шагом, как алгоритм.",
    ),
  },
  {
    id: "robot",
    sketch: "robot",
    question: l("Can a robot look around without me?", "Robot mensiz atrofni ko‘zdan kechira oladimi?", "Может ли робот осмотреться без меня?"),
    tried: l(
      "In our school robotics club I built a reconnaissance robot with Arduino and C. Nobody steers it.",
      "Maktab robototexnika to‘garagida Arduino va C yordamida razvedka roboti yasadim. Uni hech kim boshqarmaydi.",
      "В школьном кружке робототехники я собрал робота-разведчика на Arduino и C. Им никто не управляет.",
    ),
    happened: l(
      "It did. And it took first place in the Fergana Region.",
      "Ha, oladi. U Farg‘ona viloyatida birinchi o‘rinni oldi.",
      "Может. Он занял первое место в Ферганской области.",
    ),
  },
  {
    id: "voices",
    sketch: "voices",
    question: l("Can strangers teach a machine to speak?", "Begonalar mashinaga gapirishni o‘rgata oladimi?", "Могут ли прохожие научить машину говорить?"),
    tried: l(
      "We went street by street and asked people to read a book aloud for about 1 minute.",
      "Ko‘chama-ko‘cha yurib, odamlardan 1 daqiqacha kitobni ovoz chiqarib o‘qib berishni so‘radik.",
      "Мы ходили по улицам и просили людей почитать книгу вслух около 1 минуты.",
    ),
    happened: l(
      "Their voices became our own data, and TH-Labs learned from it.",
      "Ularning ovozi o‘z ma’lumotimizga aylandi, TH-Labs undan o‘rgandi.",
      "Их голоса стали нашими данными, и TH-Labs на них учился.",
    ),
  },
  {
    id: "aura",
    sketch: "face",
    question: l("Can code edit an aura video?", "Kod aura videosini montaj qila oladimi?", "Может ли код смонтировать аура-видео?"),
    tried: l(
      "Just for fun, I made Aure Farms. It watches a face and follows how it moves.",
      "Shunchaki qiziq uchun Aure Farms’ni yasadim. U yuzni kuzatadi va harakatiga ergashadi.",
      "Просто ради забавы я сделал Aure Farms. Он смотрит на лицо и следит за его движением.",
    ),
    happened: l(
      "It edits you like the aura videos on YouTube.",
      "U sizni YouTube’dagi aura videolaridek montaj qiladi.",
      "Он монтирует вас как в аура-видео на YouTube.",
    ),
  },
  {
    id: "next-word",
    sketch: "words",
    question: l("How does a machine choose the next word?", "Mashina keyingi so‘zni qanday tanlaydi?", "Как машина выбирает следующее слово?"),
    tried: l(
      "I’m learning how to prepare datasets and train language models.",
      "Ma’lumot to‘plamlarini tayyorlash va til modellarini o‘qitishni o‘rganyapman.",
      "Учусь готовить наборы данных и обучать языковые модели.",
    ),
    happened: l(
      "No answer yet. I’ll write it here when I find out.",
      "Hali javob yo‘q. Topsam, shu yerga yozaman.",
      "Ответа пока нет. Когда узнаю, напишу здесь.",
    ),
    running: true,
  },
];
