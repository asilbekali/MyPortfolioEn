import { l } from "@/lib/lang";
import type { Book } from "@/lib/library";

/** What the Bookshelf shows until you save something in /admin. After that, /admin is the place to change it. */
export const books: Book[] = [
  {
    id: "school",
    title: l("School encyclopedia", "Maktab ensiklopediyasi", "Школьная энциклопедия"),
    author: l("From my mother’s school library", "Onamning maktab kutubxonasidan", "Из школьной библиотеки мамы"),
    text: l(
      "New Year’s Eve 2019, no electricity, and I was afraid of the dark. My mother gave me this and said: “Enter the book.” I read it by flashlight.",
      "2019-yil, Yangi yil kechasi. Chiroq yo‘q, men qorong‘ilikdan qo‘rqardim. Onam kitobni berib: “Kitobning ichiga kir”, dedi. Uni fonar yorug‘ida o‘qidim.",
      "Новогодняя ночь 2019 года, света нет, а я боюсь темноты. Мама дала мне книгу и сказала: «Войди в книгу». Я читал её с фонариком.",
    ),
    learned: l(
      "Radar, the first computers, and the network that became the internet. When I looked up, the dark no longer scared me.",
      "Radar, ilk kompyuterlar va keyin internetga aylangan tarmoq. Boshimni ko‘targanimda, qorong‘ilik endi qo‘rqinchli emasdi.",
      "Радар, первые компьютеры и сеть, которая стала интернетом. Когда я поднял голову, темнота больше не пугала.",
    ),
    pages: l(
      "Radar\n\nA radio wave is sent out. It strikes an object and returns as an echo. The time it takes tells the operator how far away the object is, even at night or in fog.\n---\nComputer\n\nThe first electronic machines filled whole rooms. They were built to break codes and to work out tables of numbers faster than any person could.\n---\nNetwork\n\nA message is cut into small packets. Each finds its own way from one machine to the next, and at the end they are put back together. If one road is closed, they take another.\n---\nTransistor\n\nA tiny switch with no moving parts. Put enough of them together and they can remember, count and decide.",
      "Radar\n\nRadioto‘lqin yuboriladi. U jismga urilib, aks-sado bo‘lib qaytadi. Ketgan vaqtga qarab jism qancha uzoqdaligi bilinadi, hatto tunda yoki tumanda ham.\n---\nKompyuter\n\nIlk elektron mashinalar butun xonani egallagan. Ular shifrlarni ochish va sonlar jadvalini odamdan tezroq hisoblash uchun yaratilgan.\n---\nTarmoq\n\nXabar mayda bo‘laklarga bo‘linadi. Har biri mashinadan mashinaga o‘z yo‘lini topadi va oxirida yana birlashadi. Bir yo‘l yopiq bo‘lsa, boshqasidan ketadi.\n---\nTranzistor\n\nHarakatlanadigan qismi yo‘q mitti kalit. Ularning ko‘pi birlashsa, eslab qoladi, sanaydi va qaror qiladi.",
      "Радар\n\nРадиоволна отправляется в путь, ударяется о предмет и возвращается эхом. По времени видно, как далеко предмет, даже ночью или в тумане.\n---\nКомпьютер\n\nПервые электронные машины занимали целые комнаты. Их строили, чтобы взламывать шифры и считать таблицы чисел быстрее любого человека.\n---\nСеть\n\nСообщение делят на маленькие пакеты. Каждый сам находит путь от машины к машине, а в конце их собирают снова. Если одна дорога закрыта, они идут по другой.\n---\nТранзистор\n\nКрошечный переключатель без движущихся частей. Если собрать их много, они могут помнить, считать и решать.",
    ),
    colour: "red",
    thick: true,
  },
];
