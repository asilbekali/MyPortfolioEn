import type { GlyphName } from "@/data/glyphs";
import { l, type Text } from "@/lib/lang";

/** Names that are the same in every language. Everything else is l("English", "O‘zbekcha", "Русский"). */
const same = (s: string) => l(s, s, s);

export const contact = {
  telegram: { label: "@Asilbek_nt", href: "https://t.me/Asilbek_nt" },
  email: { label: "asilbekabdugafforov7@gmail.com", href: "mailto:asilbekabdugafforov7@gmail.com" },
  instagram: { label: "@theasilbek.hq", href: "https://www.instagram.com/theasilbek.hq/" },
  github: { label: "asilbekali", href: "https://github.com/asilbekali" },
  linkedin: { label: "asilbek-abdugafforov", href: "https://www.linkedin.com/in/asilbek-abdugafforov" },
};

export const stack = ["TypeScript", "Node.js", "NestJS", "React", "Next.js", "PostgreSQL", "MongoDB", "Python"] as const;

export type Chapter = {
  title: Text;
  text: Text;
  visual: "plus" | "generator" | "steps" | "bits" | "book" | "robot" | "class" | "work";
};

export const chapters: Chapter[] = [
  {
    title: l("A faster plus sign", "Tezroq plyus", "Плюс, но быстрее"),
    text: l("In kindergarten we drew plus signs one by one, in every other box. It felt slow, so I drew one long line across the page and dropped a short one into every box. My teacher called it a mistake. I was looking for a faster way before I knew what a computer was.", "Bog‘chada plyuslarni bittalab, bir katak oralatib chizardik. Bu menga sekin tuyuldi: varaq bo‘ylab bitta uzun chiziq tortib, har katakka kalta chiziq qo‘ydim. Tarbiyachim buni xato dedi. Kompyuter nimaligini bilmasimdan oldin ham tezroq yo‘l izlardim.", "В детском саду мы рисовали плюсы по одному, через клетку. Мне было медленно, и я провёл одну длинную линию через всю страницу, а в каждую клетку поставил короткую. Воспитательница назвала это ошибкой. Я искал путь быстрее ещё до того, как узнал, что такое компьютер."),
    visual: "plus",
  },
  {
    title: l("Grandfather’s generator", "Bobomning generatori", "Генератор деда"),
    text: l("Science was the language of our home. My grandfather was a physics professor, and my mother is a physics teacher. Once I took his lab equipment up to the roof, spun a small generator and got a painful shock. I ran to him with questions. Why did it shock me? Who invented this? How do we use it?", "Uyimizning tili ilm-fan edi. Bobom fizika professori bo‘lgan, onam fizika o‘qituvchisi. Bir kuni bobomning jihozlarini tomga olib chiqib, kichik generatorni aylantirdim va meni qattiq tok urdi. Savollar bilan uning oldiga yugurdim. Nega tok urdi? Buni kim ixtiro qilgan? Undan qanday foydalanamiz?", "Языком нашего дома была наука. Дед был профессором физики, мама преподаёт физику. Однажды я унёс его приборы на крышу, раскрутил маленький генератор, и меня больно ударило током. Я побежал к нему с вопросами. Почему ударило? Кто это придумал? Как мы этим пользуемся?"),
    visual: "generator",
  },
  {
    title: l("The word algorithm", "“Algoritm” degan so‘z", "Слово «алгоритм»"),
    text: l(
      "My grandfather tried to explain the generator, but I was too young to understand. So he told me what an algorithm is, and who created it. Then he explained the same machine again, step by step, and I got it. An algorithm is the key to understanding anything. After that I wanted to know how everything works.",
      "Bobom generatorni tushuntirmoqchi bo‘ldi, lekin men kichkina edim, tushunmadim. Shunda u algoritm nimaligini va uni kim yaratganini aytib berdi. Keyin o‘sha qurilmani qadam-baqadam qayta tushuntirdi va men tushundim. Algoritm har narsani tushunish kaliti ekan. Shundan keyin hamma narsa qanday ishlashini bilgim keldi.",
      "Дед пытался объяснить мне генератор, но я был слишком мал и не понял. Тогда он рассказал, что такое алгоритм и кто его создал. Потом объяснил ту же машину ещё раз, шаг за шагом, и я понял. Алгоритм оказался ключом ко всему. После этого мне захотелось знать, как всё устроено.",
    ),
    visual: "steps",
  },
  {
    title: l("Enter the book", "Kitobning ichiga kir", "Войди в книгу"),
    text: l("On New Year’s Eve 2019 we had no electricity, and I was afraid of the dark. My mother gave my sister and me thick encyclopedias from her school library, and one trick: “Enter the book.” By flashlight I read about radar, the first computers and the network that became the internet. When I looked up, the dark no longer scared me.", "2019-yil, Yangi yil kechasi chiroq yo‘q edi, men esa qorong‘ilikdan qo‘rqardim. Onam opa-singlim bilan menga maktab kutubxonasidan qalin ensiklopediyalar berib, bitta sirni aytdi: “Kitobning ichiga kir”. Fonar yorug‘ida radar, ilk kompyuterlar va keyin internetga aylangan tarmoq haqida o‘qidim. Boshimni ko‘targanimda, qorong‘ilik endi qo‘rqinchli emasdi.", "В новогоднюю ночь 2019 года не было света, а я боялся темноты. Мама дала нам с сестрой толстые энциклопедии из школьной библиотеки и один секрет: «Войди в книгу». С фонариком я читал про радар, первые компьютеры и сеть, которая стала интернетом. Когда я поднял голову, темнота больше не пугала."),
    visual: "book",
  },
  {
    title: l("The robot that won", "G‘olib robot", "Робот-победитель"),
    text: l("In middle school I led our robotics club. I built an autonomous reconnaissance robot with Arduino and C, and it took first place in the Fergana Region Robotics Competition.", "Maktabda robototexnika to‘garagini boshqardim. Arduino va C yordamida o‘zi yuradigan razvedka roboti yasadim. U Farg‘ona viloyati robototexnika musobaqasida birinchi o‘rinni oldi.", "В средней школе я вёл наш кружок робототехники. Я собрал автономного робота-разведчика на Arduino и C, и он занял первое место на соревнованиях по робототехнике Ферганской области."),
    visual: "robot",
  },
  {
    title: l("Letters into 0 and 1", "Harflardan 0 va 1 ga", "Буквы в 0 и 1"),
    text: l(
      "In 9th grade I took part in an informatics competition. My computer science teacher showed me how to turn letters and words into 0s and 1s, the language of the machine. I learned basic Python there too.",
      "9-sinfda informatika musobaqasida qatnashdim. Informatika ustozim harf va so‘zlarni 0 va 1 ga, ya’ni mashina tiliga aylantirishni o‘rgatdi. Python asoslarini ham o‘sha yerda o‘rgandim.",
      "В 9 классе я участвовал в соревновании по информатике. Учитель информатики показал, как превращать буквы и слова в 0 и 1, язык машины. Там же я выучил основы Python.",
    ),
    visual: "bits",
  },
  {
    title: l("Three failed exams", "Uchta yiqilgan imtihon", "Три проваленных экзамена"),
    text: l("At the Najot Ta’lim bootcamp I failed the monthly exam three times. Many classmates quit. I kept going, studied with three different groups, and passed the final with 95 out of 100.", "Najot Ta’lim bootcampida oylik imtihondan uch marta yiqildim. Ko‘p guruhdoshlarim ketib qoldi. Men davom etdim, uch xil guruh bilan o‘qidim va yakuniy imtihonni 100 dan 95 ball bilan topshirdim.", "На буткемпе Najot Ta’lim я трижды провалил ежемесячный экзамен. Многие одногруппники ушли. Я продолжал, учился с тремя разными группами и сдал итоговый экзамен на 95 из 100."),
    visual: "class",
  },
  {
    title: l("The language wall", "Til devori", "Языковая стена"),
    text: l("At Payme I joined the backend team as an intern, and work moved fast in English and Russian. I watched strong technical ideas get lost because someone was missing a word. I left my job to fix that, and founded TH-Labs.", "Payme’da backend jamoasiga stajyor bo‘lib kirdim, ish ingliz va rus tillarida tez yurardi. Bitta so‘z yetishmagani uchun kuchli texnik g‘oyalar yo‘qolib ketayotganini ko‘rdim. Shuni hal qilish uchun ishdan ketib, TH-Labs’ga asos soldim.", "В Payme я пришёл стажёром в backend-команду, и работа шла быстро, на английском и русском. Я видел, как сильные технические идеи терялись, потому что кому-то не хватило слова. Я ушёл с работы, чтобы это исправить, и основал TH-Labs."),
    visual: "work",
  },
];

export type Project = {
  name: Text;
  role: Text;
  number: string;
  numberText: Text;
  text: Text;
  image: string;
  alt: Text;
  note?: Text;
  links: { label: Text; href: string }[];
};

export const projects: Project[] = [
  {
    name: same("TH-Labs"),
    role: l("Founder and CEO of a new AI startup", "Yangi AI startap asoschisi va rahbari", "Основатель и CEO нового AI-стартапа"),
    number: "83",
    numberText: l("languages. The new voice comes in about 2 seconds.", "ta til. Yangi ovoz taxminan 2 soniyada keladi.", "языка. Новый голос звучит примерно через 2 секунды."),
    text: l("We built it to kill language barriers. It is an AI dubbing system, made from scratch: you speak your language, and they hear theirs.", "Uni til to‘siqlarini yo‘q qilish uchun yaratdik. Bu noldan qurilgan AI dublyaj tizimi: siz o‘z tilingizda gapirasiz, ular o‘z tilida eshitadi.", "Мы создали его, чтобы убрать языковые барьеры. Это AI-дубляж, построенный с нуля: вы говорите на своём языке, а вас слышат на своём."),
    image: "/projects/th-labs.jpg",
    alt: l("TH-Labs website: Every call and every video, in your language", "TH-Labs sayti: har bir qo‘ng‘iroq va video sizning tilingizda", "Сайт TH-Labs: каждый звонок и каждое видео на вашем языке"),
    links: [
      { label: l("Try it on th-labs.uz", "th-labs.uz’da sinab ko‘ring", "Попробовать на th-labs.uz"), href: "https://th-labs.uz" },
      { label: l("Add it to Chrome", "Chrome’ga qo‘shish", "Добавить в Chrome"), href: "https://chromewebstore.google.com/detail/ldchkkmimnmciglkoajfjmjlnlgdbmkk" },
    ],
  },
  {
    name: same("Hamroh"),
    role: l("Full-stack developer", "Full-stack dasturchi", "Full-stack разработчик"),
    number: "3",
    numberText: l("languages in one panel: Uzbek, Russian and English.", "ta til bitta panelda: o‘zbek, rus va ingliz.", "языка в одной панели: узбекский, русский и английский."),
    text: l("A relative of mine is a manager at a care center for older people. He told me how hard it was to keep track of other branches, employees and events. So I built one panel for all of it.", "Bir qarindoshim keksalarga g‘amxo‘rlik markazida menejer. U boshqa filiallar, xodimlar va tadbirlarni nazorat qilish qanchalik qiyinligini aytdi. Shunda hammasi uchun bitta panel yasadim.", "Мой родственник работает менеджером в центре заботы о пожилых. Он рассказал, как трудно следить за другими филиалами, сотрудниками и мероприятиями. И я сделал одну панель для всего этого."),
    image: "/projects/hamroh.jpg",
    alt: l("Hamroh admin panel: totals and a monthly calendar of activities", "Hamroh admin paneli: umumiy sonlar va oylik tadbirlar taqvimi", "Панель Hamroh: итоги и календарь занятий на месяц"),
    note: l("sample data", "namuna ma’lumotlar", "данные для примера"),
    links: [
      { label: l("See the panel code", "Panel kodini ko‘rish", "Код панели"), href: "https://github.com/asilbekali/Hamroh-admin-panel" },
      { label: l("Visit hamroh.org", "hamroh.org’ga o‘tish", "Открыть hamroh.org"), href: "https://hamroh.org" },
    ],
  },
  {
    name: same("EduSearch"),
    role: l("My idea, backend developer", "Mening g‘oyam, backend dasturchi", "Моя идея, backend-разработчик"),
    number: "500+",
    numberText: l("students and 20 education centers used it while I was on the project.", "o‘quvchi va 20 ta o‘quv markazi men loyihada bo‘lganimda undan foydalangan.", "учеников и 20 учебных центров пользовались им, пока я был в проекте."),
    text: l("Students and education centers find each other here. You say what you want to learn, and it shows courses near you. I have since moved on.", "O‘quvchilar va o‘quv markazlari bu yerda bir-birini topadi. Nima o‘rganmoqchiligingizni aytasiz, u yaqin kurslarni ko‘rsatadi. Hozir bu loyihada emasman.", "Здесь ученики и учебные центры находят друг друга. Вы говорите, чему хотите учиться, и он показывает курсы рядом. Сейчас я уже не в проекте."),
    image: "/projects/edusearch-map.png",
    alt: l("A drawing of EduSearch: a student looks for English courses and sees the nearest education centers on a map", "EduSearch rasmi: o‘quvchi ingliz tili kurslarini izlab, xaritada eng yaqin markazlarni ko‘radi", "Рисунок EduSearch: ученик ищет курсы английского и видит на карте ближайшие центры"),
    note: l("English courses near you", "yaqiningizdagi ingliz tili kurslari", "курсы английского рядом"),
    links: [],
  },
  {
    name: same("Lexora"),
    role: l("My own project", "O‘z loyiham", "Мой собственный проект"),
    number: "200",
    numberText: l("students, in about 10 groups at an IELTS center, practice with it.", "o‘quvchi, IELTS markazining 10 ga yaqin guruhida, u bilan mashq qiladi.", "учеников, примерно 10 групп IELTS-центра, занимаются с ним."),
    text: l("They use it to write better. It teaches English words and shows exactly which letter you got wrong.", "Ular yaxshiroq yozish uchun foydalanadi. U inglizcha so‘zlarni o‘rgatadi va aynan qaysi harfda xato qilganingizni ko‘rsatadi.", "С ним они учатся лучше писать. Он учит английским словам и показывает, в какой именно букве ошибка."),
    image: "/projects/lexora.jpg",
    alt: l("Lexora: a box to add a word, a button to start practice, and learning statistics", "Lexora: so‘z qo‘shish oynasi, mashqni boshlash tugmasi va o‘rganish statistikasi", "Lexora: поле для нового слова, кнопка начать практику и статистика"),
    note: l("sample data", "namuna ma’lumotlar", "данные для примера"),
    links: [{ label: l("See the code", "Kodni ko‘rish", "Посмотреть код"), href: "https://github.com/asilbekali/Lexora" }],
  },
];

/** How TH-Labs got its own voice data and models. */
export const making = [
  l("We went street by street and asked strangers to read a book aloud for about 1 minute.", "Ko‘chama-ko‘cha yurib, begonalardan 1 daqiqacha kitobni ovoz chiqarib o‘qib berishni so‘radik.", "Мы ходили по улицам и просили незнакомых людей почитать книгу вслух около 1 минуты."),
  l("Their voices became our own audio data.", "Ularning ovozi o‘z audio ma’lumotimizga aylandi.", "Их голоса стали нашими собственными аудиоданными."),
  l("We trained our own AI models on it.", "Shu asosda o‘z AI modellarimizni o‘qitdik.", "На них мы обучили свои AI-модели."),
];

/** Who works with TH-Labs today. */
export const partners: { name: Text; logo: string; href?: string; flag?: boolean }[] = [
  { name: same("TechJobs"), logo: "/logos/techjobs.svg", href: "https://techjobs.uz" },
  { name: same("Najot Ta’lim"), logo: "/logos/najot-talim.svg", href: "https://najottalim.uz" },
  { name: l("A Korean university", "Koreya universiteti", "Корейский университет"), logo: "/logos/korea.svg", flag: true },
  { name: l("2 Malaysian companies", "2 ta Malayziya kompaniyasi", "2 малайзийские компании"), logo: "/logos/malaysia.svg", flag: true },
];

export type Small = { name: Text; text: Text; image: string; problem: Text; does: Text; tech: GlyphName[]; live?: string; focus?: string };

export const smaller: Small[] = [
  {
    name: same("Cody"),
    text: l("Blog platform", "Blog platformasi", "Платформа для блогов"),
    image: "/small/cody.jpg",
    problem: l("Posts on social media get lost in the feed.", "Ijtimoiy tarmoqdagi postlar lentada yo‘qolib ketadi.", "Посты в соцсетях теряются в ленте."),
    does: l("A blog of your own for texts, photos and videos. Readers can join and leave comments.", "Matn, surat va videolar uchun o‘z blogingiz. O‘quvchilar qo‘shilib, izoh qoldira oladi.", "Свой блог для текстов, фото и видео. Читатели могут присоединиться и оставлять комментарии."),
    tech: ["Next.js", "TypeScript", "Vercel"],
    live: "https://cody-indol.vercel.app",
  },
  {
    name: same("VocaBek"),
    text: l("Telegram bot for learning words", "So‘z yodlash uchun Telegram bot", "Telegram-бот для изучения слов"),
    image: "/small/vocabek.jpg",
    problem: l("New English words are easy to write down and easy to forget.", "Yangi inglizcha so‘zni yozib qo‘yish oson, unutish ham oson.", "Новые английские слова легко записать и легко забыть."),
    does: l("You send a word, its meaning and an example. The bot makes a neat card and posts it to your Telegram channel.", "So‘z, ma’nosi va misol yuborasiz. Bot chiroyli kartochka yasab, Telegram kanalingizga joylaydi.", "Вы отправляете слово, значение и пример. Бот делает аккуратную карточку и публикует её в вашем Telegram-канале."),
    tech: ["Next.js", "TypeScript", "Telegram bot"],
  },
  {
    name: same("Nasiya app"),
    text: l("Buy now, pay later in shops", "Do‘konlarda nasiyaga savdo", "Покупки в рассрочку в магазинах"),
    image: "/small/phone-shop.jpg",
    focus: "32% 40%",
    problem: l("People often buy phones, laptops and furniture now and pay later. Sellers wrote those loans in a notebook.", "Odamlar telefon, noutbuk va mebelni ko‘pincha nasiyaga oladi. Sotuvchilar bu qarzlarni daftarga yozib yurardi.", "Телефоны, ноутбуки и мебель часто покупают сейчас, а платят потом. Продавцы записывали эти долги в тетрадь."),
    does: l("The seller gives the loan in the app. It reminds customers about the loan and the payment date, and they can pay with it too.", "Sotuvchi nasiyani ilovada beradi. U xaridorga qarzi va to‘lov kunini eslatadi, to‘lovni ham shu yerda qilsa bo‘ladi.", "Продавец оформляет рассрочку в приложении. Оно напоминает покупателю о долге и дате платежа, и заплатить можно там же."),
    tech: ["NestJS", "Prisma", "PostgreSQL", "React"],
  },
  {
    name: same("UstaTop"),
    text: l("Find a craftsman nearby", "Yaqindagi ustani topish", "Найти мастера рядом"),
    image: "/small/ustatop.jpg",
    problem: l("It is hard to find a good craftsman and the right tools.", "Yaxshi usta va kerakli asbobni topish qiyin.", "Трудно найти хорошего мастера и нужные инструменты."),
    does: l("You choose a craftsman by experience and rating, add the tools you need, and order both together.", "Ustani tajribasi va reytingiga qarab tanlaysiz, kerakli asboblarni qo‘shasiz va ikkalasini birga buyurtma qilasiz.", "Вы выбираете мастера по опыту и рейтингу, добавляете нужные инструменты и заказываете всё вместе."),
    tech: ["NestJS", "Prisma", "PostgreSQL", "Telegram bot"],
  },
  {
    name: l("Video call", "Video qo‘ng‘iroq", "Видеозвонок"),
    text: l("Calls right in the browser", "Brauzerning o‘zida qo‘ng‘iroq", "Звонки прямо в браузере"),
    image: "/small/video-call.jpg",
    problem: l("Most call apps want you to install something first.", "Ko‘p qo‘ng‘iroq ilovalari avval biror narsa o‘rnatishni so‘raydi.", "Почти все приложения для звонков сначала просят что-то установить."),
    does: l("Two people open a page and see each other. The video goes straight from one browser to the other.", "Ikki kishi sahifani ochadi va bir-birini ko‘radi. Video bir brauzerdan ikkinchisiga to‘g‘ridan-to‘g‘ri boradi.", "Два человека открывают страницу и видят друг друга. Видео идёт напрямую из одного браузера в другой."),
    tech: ["WebRTC", "Socket.IO", "Express", "Node.js"],
  },
  {
    name: same("Shop Baza"),
    text: l("Stock and sales for shops", "Do‘konlar uchun ombor va savdo", "Склад и продажи для магазинов"),
    image: "/small/shop-baza.png",
    problem: l("Shop owners lose track of what is in stock and what was sold.", "Do‘kon egalari nima borligi va nima sotilganini nazorat qila olmay qoladi.", "Владельцы магазинов теряют счёт тому, что есть на складе и что продано."),
    does: l("It counts goods, sales and money, and each worker sees only their own part.", "U tovar, savdo va pulni hisoblaydi, har bir xodim faqat o‘z qismini ko‘radi.", "Он считает товары, продажи и деньги, а каждый сотрудник видит только свою часть."),
    tech: ["NestJS", "TypeScript", "Prisma", "PostgreSQL"],
  },
];

export type Entry = {
  title: Text;
  text: Text;
  result?: Text;
  logo?: string;
  icon?: "trophy" | "tree" | "school";
  href?: string;
};

export const record: { group: Text; entries: Entry[] }[] = [
  {
    group: l("Startup and work", "Startap va ish", "Стартап и работа"),
    entries: [
      {
        title: same("BEYOND Accelerator"),
        text: l("One of 34 startups chosen from 222", "222 ta ichidan tanlangan 34 startapdan biri", "Один из 34 стартапов, выбранных из 222"),
        result: l("Graduated", "Bitirdik", "Прошли до конца"),
        logo: "/logos/beyond.svg",
        href: "https://the-tech.media/news/8-startapov-poluchili-investitsionnye-predlozheniya-na-1-million-po-itogam-beyond-demo-day",
      },
      {
        title: same("USolve Hackathon"),
        text: l("A 3-month startup hackathon with 270 teams", "3 oylik startap xakaton, 270 ta jamoa", "Стартап-хакатон на 3 месяца, 270 команд"),
        result: l("Finalist", "Finalist", "Финалист"),
        logo: "/logos/u-enter.svg",
      },
      {
        title: same("TEAM Hub"),
        text: l("Startup program at TEAM University, 2025", "TEAM University startap dasturi, 2025", "Стартап-программа TEAM University, 2025"),
        result: l("Best Project, $2,000", "Eng yaxshi loyiha, $2,000", "Лучший проект, $2,000"),
        logo: "/logos/team-university.svg",
        href: "https://teamuni.uz/en/teamhub",
      },
      {
        title: same("IT Park Uzbekistan"),
        text: l("I joined as a young software engineer", "Yosh dasturchi sifatida qo‘shildim", "Вступил как молодой программист"),
        result: l("Member", "A’zo", "Участник"),
        logo: "/logos/it-park.svg",
        href: "https://outsource.gov.uz/en",
      },
      {
        title: same("Payme"),
        text: l("One of Uzbekistan’s top payment apps", "O‘zbekistonning yetakchi to‘lov ilovalaridan biri", "Одно из главных платёжных приложений Узбекистана"),
        result: l("Backend intern", "Backend stajyor", "Backend-стажёр"),
        logo: "/logos/payme.svg",
        href: "https://payme.uz",
      },
    ],
  },
  {
    group: l("Learning and teaching", "O‘qish va o‘qitish", "Учёба и преподавание"),
    entries: [
      {
        title: l("Teaching at Najot Ta’lim", "Najot Ta’limda dars berish", "Преподавание в Najot Ta’lim"),
        text: l("Like a second teacher, for Python, C, C++ and MySQL", "Ikkinchi ustozdek: Python, C, C++ va MySQL", "Как второй учитель: Python, C, C++ и MySQL"),
        result: l("Main teacher’s assistant", "Asosiy ustoz yordamchisi", "Ассистент главного учителя"),
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: l("Full-stack course, Najot Ta’lim", "Full-stack kursi, Najot Ta’lim", "Курс Full-stack, Najot Ta’lim"),
        text: l("Node.js and React", "Node.js va React", "Node.js и React"),
        result: l("Certificate", "Sertifikat", "Сертификат"),
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: l("Bootcamp, Najot Ta’lim", "Bootcamp, Najot Ta’lim", "Буткемп, Najot Ta’lim"),
        text: l("C, C++, Python and MySQL", "C, C++, Python va MySQL", "C, C++, Python и MySQL"),
        result: l("95 out of 100", "100 dan 95", "95 из 100"),
        logo: "/logos/najot-talim.svg",
        href: "https://najottalim.uz",
      },
      {
        title: l("USAID After School program", "USAID After School dasturi", "Программа USAID After School"),
        text: l("One year of startup training", "Bir yillik startap ta’limi", "Год обучения стартапам"),
        result: l("Certificate", "Sertifikat", "Сертификат"),
        logo: "/logos/usaid.png",
      },
    ],
  },
  {
    group: l("Science and school", "Ilm-fan va maktab", "Наука и школа"),
    entries: [
      {
        title: l("RSEF science fair", "RSEF ilmiy ko‘rgazmasi", "Научная выставка RSEF"),
        text: l("Research, Science and Engineering Fair", "Tadqiqot, fan va muhandislik ko‘rgazmasi", "Выставка исследований, науки и инженерии"),
        result: l("Our AI dubbing paper", "AI dublyaj haqidagi maqolamiz", "Наша статья об AI-дубляже"),
        logo: "/logos/rsef.png",
        href: "https://www.rsef.uz/en",
      },
      {
        title: l("Fergana Robotics Competition", "Farg‘ona robototexnika musobaqasi", "Соревнования по робототехнике, Фергана"),
        text: l("With a robot I built in 7th grade", "7-sinfda yasagan robotim bilan", "С роботом, которого я собрал в 7 классе"),
        result: l("1st place", "1-o‘rin", "1 место"),
        icon: "trophy",
      },
      {
        title: l("School No. 11", "11-maktab", "Школа № 11"),
        text: l("Top grade in all 22 subjects", "22 ta fanning hammasidan a’lo baho", "Высшая оценка по всем 22 предметам"),
        result: l("Principal’s Award", "Direktor mukofoti", "Награда директора"),
        icon: "school",
      },
      {
        title: l("Uzbekistan Volunteering Club", "O‘zbekiston volontyorlar klubi", "Клуб волонтёров Узбекистана"),
        text: l("Planting trees and cleaning streets", "Daraxt ekish va ko‘chalarni tozalash", "Сажаем деревья и убираем улицы"),
        icon: "tree",
      },
    ],
  },
];

export const moments = [
  { src: "/beyonddeomday_certificate.jpg", w: 2560, h: 1441, text: l("We did it! BEYOND Demo Day", "Uddaladik! BEYOND Demo Day", "Мы это сделали! BEYOND Demo Day") },
  { src: "/freshmanteam_mountainshiking.jpg", w: 2560, h: 1700, text: l("Freshman Academy team, hiking", "Freshman Academy jamoasi tog‘da", "Команда Freshman Academy в горах") },
  { src: "/beyond_demoday.jpg", w: 722, h: 986, text: l("On stage at Demo Day", "Demo Day sahnasida", "На сцене Demo Day") },
  { src: "/incubationprogram.jpg", w: 1280, h: 853, text: l("Our first $2,000", "Birinchi $2,000", "Наши первые $2,000") },
  { src: "/usolve_withteammates.jpg", w: 2560, h: 1512, text: l("The USolve hackathon team", "USolve xakaton jamoasi", "Команда хакатона USolve") },
  { src: "/beyonddeomdaypitching.jpg", w: 2560, h: 1441, text: l("Pitching TH-Labs", "TH-Labs taqdimoti", "Представляем TH-Labs") },
  { src: "/incubationprogramm.jpg", w: 1280, h: 853, text: l("TEAM Hub winners", "TEAM Hub g‘oliblari", "Победители TEAM Hub") },
  { src: "/beyondteam.jpg", w: 1280, h: 960, text: l("All the BEYOND teams", "BEYOND’ning barcha jamoalari", "Все команды BEYOND") },
];
