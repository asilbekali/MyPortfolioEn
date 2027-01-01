import { l } from "@/lib/lang";

/** Buttons, headings and small words. The stories and projects are in content.ts. */
export const words = {
  title: l("Asilbek Abdugafforov, software engineer", "Asilbek Abdugafforov, dasturchi", "Асилбек Абдугаффоров, программист"),
  description: l(
    "Software engineer and founder of TH-Labs. I build software that helps people understand each other.",
    "Dasturchi va TH-Labs asoschisi. Odamlar bir-birini tushunishiga yordam beradigan dasturlar yarataman.",
    "Программист и основатель TH-Labs. Я создаю программы, которые помогают людям понимать друг друга.",
  ),
  skip: l("Skip to content", "Asosiy qismga o‘tish", "Перейти к содержанию"),
  language: l("Language", "Til", "Язык"),

  nav: {
    main: l("Main", "Asosiy", "Главное"),
    story: l("Story", "Hikoyam", "История"),
    work: l("Work", "Ishlarim", "Работы"),
    record: l("Achievements", "Yutuqlar", "Достижения"),
    photos: l("Photos", "Suratlar", "Фото"),
    lab: l("Lab", "Laboratoriya", "Лаборатория"),
    books: l("Books", "Kitoblar", "Книги"),
    blog: l("Blog", "Blog", "Блог"),
    talk: l("Let’s talk", "Gaplashamiz", "Написать мне"),
    menu: l("Menu", "Menyu", "Меню"),
    close: l("Close", "Yopish", "Закрыть"),
  },

  hero: {
    label: l("Introduction", "Tanishuv", "Знакомство"),
    // The word between the stars glows red. A / starts a new line.
    title: l("It *shocked* me./So I asked why.", "Meni *tok urdi*./“Nega?” dedim.", "Меня *ударило*/током. Почему?"),
    text: l(
      "My grandfather explained it step by step, with algorithms. Now I build software that helps people understand each other.",
      "Bobom buni algoritm bilan, qadam-baqadam tushuntirdi. Endi odamlar bir-birini tushunishiga yordam beradigan dasturlar yarataman.",
      "Дед объяснил это шаг за шагом, через алгоритм. Теперь я создаю программы, которые помогают людям понимать друг друга.",
    ),
    picture: l(
      "Painting of a boy watching a spark jump across an old hand-cranked generator, with lab glass and an early computer around him",
      "Rasm: bola eski qo‘l generatoridagi uchqunga qarab turibdi, atrofida laboratoriya idishlari va eski kompyuter",
      "Картина: мальчик смотрит на искру старого ручного генератора, вокруг лабораторная посуда и старый компьютер",
    ),
    spark: l("Make a spark", "Uchqun chiqarish", "Создать искру"),
    down: l("scroll down", "pastga tushing", "листайте вниз"),
    work: l("See my work", "Ishlarimni ko‘rish", "Мои работы"),
  },

  about: {
    title: l("Hi, I’m Asilbek.", "Salom, men Asilbek.", "Привет, я Асилбек."),
    text: l(
      "I’m a software engineer and the founder of TH-Labs. I live in Tashkent.",
      "Men dasturchiman va TH-Labs asoschisiman. Toshkentda yashayman.",
      "Я программист и основатель TH-Labs. Живу в Ташкенте.",
    ),
    stage: l("on stage", "sahnada", "на сцене"),
    stageAlt: l("Asilbek on stage", "Asilbek sahnada", "Асилбек на сцене"),
    work: l("at work", "ishda", "за работой"),
    workAlt: l("Asilbek at his laptop", "Asilbek noutbuk oldida", "Асилбек за ноутбуком"),
    tools: l("Tools", "Vositalar", "Инструменты"),
  },

  story: {
    title: l("How I got here", "Bu yergacha yo‘lim", "Как я сюда пришёл"),
    play: l("Play", "Davom etish", "Включить"),
    pause: l("Pause", "To‘xtatish", "Пауза"),
    light: l("Move the light to read", "O‘qish uchun chiroqni suring", "Двигайте свет, чтобы читать"),
    generator: l("A hand-cranked generator with a spark between its two metal balls", "Ikki metall shar orasida uchqun chiqqan qo‘l generatori", "Ручной генератор с искрой между двумя металлическими шарами"),
    robot: l("Asilbek at school holding a framed certificate", "Asilbek maktabda ramkali sertifikat bilan", "Асилбек в школе с сертификатом в рамке"),
    class: l("Students with laptops listening to a teacher at Najot Ta’lim", "Najot Ta’limda noutbukli o‘quvchilar ustozni tinglamoqda", "Ученики с ноутбуками слушают учителя в Najot Ta’lim"),
    work: l("Asilbek thinking over a laptop covered in stickers", "Asilbek stikerli noutbuk oldida o‘ylab o‘tiribdi", "Асилбек думает за ноутбуком с наклейками"),
    // The generator, explained as an algorithm.
    steps: [
      l("Turn the wheel", "G‘ildirakni aylantir", "Крути колесо"),
      l("Charge builds up", "Zaryad yig‘iladi", "Копится заряд"),
      l("It gathers on two metal balls", "U ikki metall sharda to‘planadi", "Он собирается на двух шарах"),
      l("It jumps across: a spark!", "U sakrab o‘tadi: uchqun!", "Он перескакивает: искра!"),
    ],
    replay: l("Explain it again", "Yana tushuntirish", "Объяснить ещё раз"),
    // The letters that turn into 0 and 1.
    word: l("WHY", "NEGA", "КОД"),
    type: l("Type a word", "So‘z yozing", "Напишите слово"),
    // The page that is read by flashlight.
    pages: [
      { name: l("Radar", "Radar", "Радар"), text: l(
        "A radio wave is sent out. It strikes an object and returns as an echo. The time it takes tells the operator how far away the object is, even at night or in fog.",
        "Radioto‘lqin yuboriladi. U jismga urilib, aks-sado bo‘lib qaytadi. Ketgan vaqtga qarab jism qancha uzoqdaligi bilinadi, hatto tunda yoki tumanda ham.",
        "Радиоволна отправляется в путь, ударяется о предмет и возвращается эхом. По времени видно, как далеко предмет, даже ночью или в тумане.") },
      { name: l("Computer", "Kompyuter", "Компьютер"), text: l(
        "The first electronic machines filled whole rooms. They were built to break codes and to work out tables of numbers faster than any person could.",
        "Ilk elektron mashinalar butun xonani egallagan. Ular shifrlarni ochish va sonlar jadvalini odamdan tezroq hisoblash uchun yaratilgan.",
        "Первые электронные машины занимали целые комнаты. Их строили, чтобы взламывать шифры и считать таблицы чисел быстрее любого человека.") },
      { name: l("Network", "Tarmoq", "Сеть"), text: l(
        "A message is cut into small packets. Each finds its own way from one machine to the next, and at the end they are put back together. If one road is closed, they take another.",
        "Xabar mayda bo‘laklarga bo‘linadi. Har biri mashinadan mashinaga o‘z yo‘lini topadi va oxirida yana birlashadi. Bir yo‘l yopiq bo‘lsa, boshqasidan ketadi.",
        "Сообщение делят на маленькие пакеты. Каждый сам находит путь от машины к машине, а в конце их собирают снова. Если одна дорога закрыта, они идут по другой.") },
      { name: l("Transistor", "Tranzistor", "Транзистор"), text: l(
        "A tiny switch with no moving parts. Put enough of them together and they can remember, count and decide.",
        "Harakatlanadigan qismi yo‘q mitti kalit. Ularning ko‘pi birlashsa, eslab qoladi, sanaydi va qaror qiladi.",
        "Крошечный переключатель без движущихся частей. Если собрать их много, они могут помнить, считать и решать.") },
    ],
  },

  plus: {
    label: l("A squared notebook page with plus signs in its boxes", "Katakli daftar varag‘i, kataklarida plyus belgilari", "Страница в клетку с плюсами в клетках"),
    lines: l("line|lines", "ta chiziq", "линия|линии|линий"),
    signs: l("plus sign|plus signs", "ta plyus", "плюс|плюса|плюсов"),
    slow: l("Slow way", "Sekin usul", "Медленно"),
    mine: l("My way", "Mening usulim", "По-моему"),
  },

  work: {
    title: l("Things I built", "Men yaratgan narsalar", "Что я создал"),
    partners: l("TH-Labs works with", "TH-Labs hamkorlari", "С TH-Labs работают"),
    more: l("and more people and companies keep joining", "va yangi odamlar, kompaniyalar qo‘shilmoqda", "и к нам приходят новые люди и компании"),
    look: l("Look", "Ko‘ring", "Смотрите"),
    open: l("Open", "Ochish:", "Открыть"),
    smaller: l("and some smaller ones", "va kichikroq loyihalar", "и проекты поменьше"),
    problem: l("The problem", "Muammo", "Проблема"),
    does: l("What it does", "Nima qiladi", "Что он делает"),
    built: l("Built with", "Nimada qilingan", "На чём сделан"),
    openIt: l("Open it", "Ochish", "Открыть"),
  },

  record: { title: l("Achievements", "Yutuqlar", "Достижения") },

  photos: {
    title: l("Photos", "Suratlar", "Фото"),
    open: l("Open photo:", "Suratni ochish:", "Открыть фото:"),
    one: l("Photo", "Surat", "Фото"),
    bigger: l("Make this photo bigger", "Suratni kattalashtirish", "Увеличить фото"),
  },

  lab: {
    title: l("Lab", "Laboratoriya", "Лаборатория"),
    sub: l("I ask a question, then I build something to find the answer", "avval savol beraman, keyin javobini topish uchun biror narsa yasayman", "сначала задаю вопрос, потом что-то строю, чтобы найти ответ"),
    description: l("Questions Asilbek Abdugafforov tries to answer by building things.", "Asilbek Abdugafforov biror narsa yasab javob topadigan savollar.", "Вопросы, на которые Асилбек Абдугаффоров отвечает, создавая что-то новое."),
    tried: l("What I did", "Nima qildim", "Что я сделал"),
    happened: l("What happened", "Nima bo‘ldi", "Что получилось"),
    done: l("done", "tugadi", "готово"),
    running: l("still running", "davom etmoqda", "ещё идёт"),
    // The drawing of the last experiment: a sentence, and three guesses for its next word.
    guess: [l("So I asked", "Men so‘radim:", "Я спросил:"), l("why", "nega", "почему"), l("how", "qanday", "как"), l("who", "kim", "кто")],
    next: l("Have a question I should test?", "Sinab ko‘rishim kerak bo‘lgan savolingiz bormi?", "Есть вопрос, который мне стоит проверить?"),
    send: l("Send it to me", "Menga yuboring", "Пришлите его мне"),
  },

  books: {
    title: l("Bookshelf", "Kitob javoni", "Книжная полка"),
    sub: l("books that changed how I think", "fikrlashimni o‘zgartirgan kitoblar", "книги, которые изменили мои мысли"),
    description: l("Books that changed how Asilbek Abdugafforov thinks.", "Asilbek Abdugafforovning fikrlashini o‘zgartirgan kitoblar.", "Книги, которые изменили мышление Асилбека Абдугаффорова."),
    tap: l("Take a book", "Kitobni oling", "Возьмите книгу"),
    learned: l("What stayed with me", "Menda nima qoldi", "Что осталось со мной"),
    source: l("Where this book comes from", "Bu kitob qayerdan", "Откуда эта книга"),
    reading: l("Pages of the book", "Kitob sahifalari", "Страницы книги"),
    page: l("Page", "Sahifa", "Страница"),
    loading: l("Opening the page", "Sahifa ochilmoqda", "Страница открывается"),
    failed: l("This page did not open. Please try again.", "Sahifa ochilmadi. Qayta urinib ko‘ring.", "Страница не открылась. Попробуйте ещё раз."),
    more: l("The next ones are on their way.", "Keyingilari yo‘lda.", "Следующие уже в пути."),
    advise: l("What should I read next? Tell me", "Keyin nima o‘qiy? Aytib bering", "Что мне прочитать дальше? Подскажите"),
  },

  blog: {
    title: l("Blog", "Blog", "Блог"),
    sub: l("notes, photos and videos from my days", "kunlarimdan qaydlar, suratlar va videolar", "заметки, фото и видео из моих дней"),
    description: l("Notes, photos and videos from Asilbek Abdugafforov.", "Asilbek Abdugafforovdan qaydlar, suratlar va videolar.", "Заметки, фото и видео Асилбека Абдугаффорова."),
    all: l("All posts", "Barcha postlar", "Все посты"),
    soon: l("First post coming soon", "Birinchi post tez orada", "Первый пост уже скоро"),
    until: l("Until then, you can find me here.", "Ungacha meni shu yerdan topasiz.", "А пока меня можно найти здесь."),
    more: l("More posts", "Boshqa postlar", "Другие посты"),
    show: l("Show", "Ko‘rsatish", "Показать"),
    kinds: {
      all: l("All", "Hammasi", "Все"),
      photos: l("Photos", "Suratlar", "Фото"),
      videos: l("Videos", "Videolar", "Видео"),
      notes: l("Notes", "Qaydlar", "Заметки"),
    },
    pictures: l("picture|pictures", "ta surat", "фото"),
    video: l("Video", "Video", "Видео"),
    moment: l("A moment", "Bir lahza", "Момент"),
    photo: l("Photo", "Surat", "Фото"),
    by: l("A post by Asilbek Abdugafforov.", "Asilbek Abdugafforov posti.", "Пост Асилбека Абдугаффорова."),
    missing: l("Post not found", "Post topilmadi", "Пост не найден"),
    copy: l("Copy the link", "Havolani nusxalash", "Скопировать ссылку"),
    copied: l("Link copied", "Nusxalandi", "Ссылка скопирована"),
    like: l("Like this post", "Postga layk bosish", "Поставить лайк"),
    likes: l("like|likes", "ta layk", "лайк|лайка|лайков"),
    liked: l("Thank you!", "Rahmat!", "Спасибо!"),
    likeIt: l("Like it?", "Yoqdimi?", "Понравилось?"),
  },

  contact: {
    title: l("Let’s talk", "Gaplashamiz", "Поговорим"),
    ideas: [
      { label: l("A project", "Loyiha", "Проект"), text: l("Hi Asilbek, I have a project for you: ", "Salom Asilbek, siz uchun loyiham bor: ", "Привет, Асилбек! У меня есть для тебя проект: ") },
      { label: l("TH-Labs", "TH-Labs", "TH-Labs"), text: l("Hi Asilbek, I want to try TH-Labs. ", "Salom Asilbek, TH-Labs’ni sinab ko‘rmoqchiman. ", "Привет, Асилбек! Хочу попробовать TH-Labs. ") },
      { label: l("Just saying hi", "Shunchaki salom", "Просто привет"), text: l("Hi Asilbek! ", "Salom Asilbek! ", "Привет, Асилбек! ") },
    ],
    message: l("Your message", "Xabaringiz", "Ваше сообщение"),
    name: l("Your name", "Ismingiz", "Ваше имя"),
    reply: l("Email or Telegram", "Email yoki Telegram", "Email или Telegram"),
    send: l("Send message", "Yuborish", "Отправить"),
    sending: l("Sending", "Yuborilmoqda", "Отправляю"),
    sent: l("Sent. I’ll write back soon.", "Yuborildi. Tez orada javob yozaman.", "Отправлено. Скоро отвечу."),
    slow: l("Too many messages. Try again in 10 minutes.", "Xabarlar juda ko‘p. 10 daqiqadan keyin urinib ko‘ring.", "Слишком много сообщений. Попробуйте через 10 минут."),
    failed: l("It didn’t send. Message me here:", "Yuborilmadi. Menga shu yerda yozing:", "Не отправилось. Напишите мне сюда:"),
  },

  footer: {
    line: l("Stay curious.", "Qiziquvchan bo‘ling.", "Будьте любопытны."),
    city: l("Tashkent", "Toshkent", "Ташкент"),
    top: l("Back to the top", "Yuqoriga", "Наверх"),
  },

  lost: {
    title: l("There’s nothing at this address", "Bu manzilda hech narsa yo‘q", "По этому адресу ничего нет"),
    text: l("The page may have been moved or removed.", "Sahifa ko‘chirilgan yoki o‘chirilgan bo‘lishi mumkin.", "Возможно, страницу перенесли или удалили."),
    home: l("Go to the home page", "Bosh sahifaga o‘tish", "На главную"),
  },

  back: l("Back", "Orqaga", "Назад"),
  next: l("Next", "Keyingi", "Дальше"),
  close: l("Close", "Yopish", "Закрыть"),
};
