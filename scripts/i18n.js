// Language switcher: EN (original HTML) / RO / RU
(function () {
  var badge = function (t) { return '<span class="badge-current">' + t + '</span>'; };
  var muted = function (t) { return '<span class="text-muted h6">' + t + '</span>'; };
  var a = function (href, t) { return '<a href="' + href + '" target="_blank" class="text-primary">' + t + '</a>'; };
  var DOC_TG = 'https://docs.google.com/document/d/1OTqKW-5u0Zqtz6pn-rCHxvl4Mibcq1f-ay6eePTBqEk/edit?pli=1&tab=t.0';
  var GH_RBN = 'https://github.com/CojocaruLiviu/RentBuyNumber';
  var LIC = 'https://drive.google.com/drive/folders/14ZNDUyTLatIL_JwGpP7R5fM48ikl0PsA?usp=sharing';
  var DIP = 'https://drive.google.com/drive/folders/1a4P895XdLlvGgfzfND80paJDyvdp2eJV?usp=sharing';

  var T = {
    ro: {
      'nav.about': 'Despre', 'nav.portfolio': 'Portofoliu', 'nav.skills': 'Abilități', 'nav.experience': 'Experiență',
      'nav.education': 'Studii', 'nav.contact': 'Contact',
      'hero.role': 'Full Stack Developer · App Dev · Android Dev',
      'hero.ai': '<i class="fas fa-robot me-1"></i> AI avansat',
      'hero.download': 'Descarcă CV', 'hero.hire': 'Angajează-mă',
      'about.title': 'Despre mine',
      'about.p1': 'Salut! Numele meu este Liviu. Am absolvit Universitatea de Stat „Alecu Russo” din Bălți. Sunt pasionat de programare, am cunoștințe solide în dezvoltarea aplicațiilor web, în special front-end în React, dar și o experiență bogată în back-end PHP/JS. Am lucrat cu integrări de API-uri și am configurat baze de date pentru diverse nevoi. Sunt adaptabil, energic și îmi doresc mereu să învăț lucruri noi.',
      'about.p2': 'Folosesc instrumentele AI la un <b>nivel avansat</b> în munca de zi cu zi: scriere de cod asistată de AI, prompt engineering, integrarea API-urilor LLM în aplicații și automatizarea proceselor, ceea ce mă ajută să livrez mai rapid și la o calitate mai înaltă.',
      'about.p3': 'În general, sunt o persoană responsabilă, fac totul la timp, duc lucrurile la bun sfârșit și nu-mi place să-mi pierd timpul ineficient.',
      'bio.title': 'Bio', 'bio.age': 'Vârsta', 'bio.yo': 'ani', 'bio.email': 'Email', 'bio.phone': 'Telefon',
      'bio.lang': 'Limbi', 'bio.live': 'Locuiesc', 'bio.city': 'Chișinău', 'bio.exp': 'Experiență',
      'bio.years': '&gt; 3 ani', 'bio.now': 'Acum la', 'bio.aiv': 'Utilizator avansat',
      'skills.title': 'Abilități profesionale',
      'lvl.adv': 'Avansat', 'lvl.med': 'Mediu', 'lvl.beg': 'Începător',
      'ai.title': 'Abilități AI <span class="ai-level">Avansat</span>',
      'ai.intro': 'Lucrez cu AI la un nivel avansat și îl folosesc zilnic ca instrument de inginerie pentru a construi, depana și livra software mai rapid.',
      'ai.c1t': 'Dezvoltare asistată de AI', 'ai.c1p': 'Scriere de cod, refactorizare, code review și depanare cu agenți și asistenți AI.',
      'ai.c2t': 'Prompt Engineering', 'ai.c2p': 'Prompturi clare și structurate, cu context bun, pentru rezultate de încredere și de calitate.',
      'ai.c3t': 'Integrare LLM', 'ai.c3p': 'Integrarea API-urilor LLM în aplicații web și boți: chat, generare de text, extragere de date.',
      'ai.c4t': 'Automatizare', 'ai.c4p': 'Automatizarea sarcinilor repetitive și a proceselor de business cu agenți AI și scripturi.',
      'exp.title': 'Experiență profesională',
      'exp.panda.h': 'Manager/Developer/QA ' + muted('la Panda Tour') + badge('Actual'),
      'exp.panda.d': '24 februarie 2026 - Prezent',
      'exp.panda.p': 'Îmbin managementul operațional, dezvoltarea și QA într-o companie de turism. Automatizez gestionarea prețurilor la excursii, a grupurilor de cumpărători și a comisioanelor agențiilor prin API-ul REST al companiei (scripturi Python), înlocuind munca manuală repetitivă din panoul de administrare, și asigur QA pentru platforma de rezervări, inclusiv teste UI automate. Am construit o bază de cunoștințe internă și agenți AI (Claude Code) care permit echipei să execute rapid și uniform operațiunile recurente.',
      'exp.free.h': 'Full-Stack Developer, aplicații Web și Telegram ' + muted('Freelance'),
      'exp.free.d': 'Aprilie 2025 - Noiembrie 2025',
      'exp.free.p1': 'Am dezvoltat o ' + a(DOC_TG, 'aplicație Telegram Mini App') + ' pentru închirierea și cumpărarea de numere virtuale (React, TypeScript, Prisma, PostgreSQL): conturi de utilizator, alimentarea soldului în criptomonede, comisioane configurabile, interfață RO/EN și temă luminoasă/întunecată.',
      'exp.free.p2': 'Am dezvoltat un cazinou web cu un sistem modular de conținut: textele și imaginile de pe tot site-ul se gestionează din baza de date, fără modificări în cod.',
      'exp.free.p3': 'În prezent refac aceste proiecte ca ' + a(GH_RBN, 'proiect personal') + ', cu o arhitectură mai curată și funcționalități extinse.',
      'exp.ven.h': 'Full-Stack developer React/Php ' + muted('la VenTechMedia'),
      'exp.ven.d': 'Februarie 2024 - Martie 2025',
      'exp.ven.p': 'Am dezvoltat CRM-ul companiei de la cap la coadă: am proiectat și implementat întreaga logică back-end (PHP), inclusiv un sistem de permisiuni pe roluri și subroluri, și o mare parte din front-end-ul React cu componente MUI și fluxuri complexe de pagini.',
      'exp.uni.h': 'Junior Java Developer ' + muted('la Unifun'),
      'exp.uni.d': 'Septembrie 2023 - Noiembrie 2023',
      'exp.uni.p': 'Am dezvoltat și întreținut funcționalități Java în mai multe proiecte ale companiei, lucrând într-un cod existent, în cadrul unei echipe de dezvoltare.',
      'exp.hal.h': 'Web Developer ' + muted('la Halley Soft'),
      'exp.hal.d': 'Octombrie 2022 - Decembrie 2022',
      'exp.hal.p': 'Stagiu universitar: am diagnosticat și remediat erori într-un editor de text web (HTML, JavaScript).',
      'exp.mob.h': 'Dezvoltare aplicații mobile ' + muted('cursuri la USARB'),
      'exp.mob.d': 'Ianuarie 2023 - Mai 2023',
      'exp.mob.p': 'Am realizat o aplicație Android de tip Instagram (Java, Android Studio), cu înregistrare, autentificare și încărcare de fotografii prin Firebase.',
      'exp.calc.h': 'Calculator web la cursul de Rețele ' + muted('cursuri la USARB'),
      'exp.calc.d': 'Septembrie 2022 - Decembrie 2022',
      'exp.calc.p': 'Am realizat un calculator web (HTML, JavaScript) care rezolvă automat sarcinile cursului de adresare IP și măști de subrețea, accelerând verificarea și reducând erorile de calcul.',
      'exp.test.h': 'Testarea automată a aplicațiilor mobile ' + muted('teza de an și teza de licență la USARB'),
      'exp.test.d': 'Septembrie 2021 - Mai 2023',
      'exp.test.p': 'Teza de an și teza de licență: testarea automată a aplicației mobile MyBalti cu trei instrumente de testare diferite, inclusiv Appium. Teza a fost susținută cu nota 10.',
      'pf.title': 'Portofoliu',
      'pf.bm.t': 'Birthday Manager: Telegram Mini App și bot',
      'pf.bm.p': 'Aplicație complet funcțională pentru zilele de naștere, care rulează în Telegram ca Mini App și în orice browser. Adaugi persoanele o singură dată, iar în ziua respectivă botul trimite automat un mesaj în Telegram cu numele și vârsta împlinită, la ora aleasă (implicit 12:00, Europe/Chisinau, ora de vară gestionată automat). Memento opțional cu o zi înainte, buton <b>🔁 Repetă peste X ore</b> sub fiecare mesaj, panou cu zilele de naștere de azi și cele apropiate, căutare, sortare, filtre, export CSV, română / rusă / engleză (interfața și mesajele botului), temă luminoasă / întunecată / automată. Realizat cu Next.js 16, React 19, TypeScript și Tailwind; datele în <b>Supabase</b> (PostgreSQL cu row-level security); găzduit pe <b>Vercel</b>, cu Vercel Cron pentru verificarea orară și cache Upstash Redis opțional. Securitate: validarea HMAC a <code>initData</code> Telegram, sesiuni semnate, limitări de cereri și cote pe cont, teste unitare cu Vitest. Codul sursă e într-un repository privat, disponibil la cerere.',
      'pf.tg.t': 'Aplicație web Telegram pentru cumpărarea de numere',
      'pf.tg.p': 'Am realizat o aplicație web Telegram pentru cumpărarea de numere. Disponibilă în <a href="' + GH_RBN + '" target="_blank">repository-ul</a> meu GitHub: bază de date Prisma pentru utilizatori, alimentarea balanței cu cripto, temă deschisă/întunecată, selectarea limbii ro/en și opțiuni de comisioane, folosind Cloudflare API tunnel.',
      'pf.calc.t': 'Calculator web pentru rețele',
      'pf.calc.p': 'Am creat un calculator web care rezolvă sarcinile propuse de un profesor de la UTM care predă cursul de rețele.',
      'pf.calc.l': 'Link la calculator pe Git',
      'pf.and.t': 'Aplicație Android cu Firebase',
      'pf.and.p': 'Am realizat o aplicație Android în Android Studio care permite autentificarea, înregistrarea și încărcarea fotografiilor. Disponibilă în <a href="https://github.com/CojocaruLiviu/InstaLab" target="_blank">repository-ul</a> meu GitHub.',
      'pf.test.t': 'Testarea automată a aplicațiilor mobile',
      'pf.test.p': 'Executarea pașilor de testare automată a aplicației MyBalti folosind Appium. <b>Teza a fost susținută cu nota 10, media generală 9,11.</b>',
      'pf.test.l': '<a href="' + LIC + '" target="_blank">Link la teza de licență</a> și <a href="' + DIP + '" target="_blank">link la diplomă</a>',
      'pf.cat.t': 'Catalog școlar online: Gimnaziul Cașunca',
      'pf.cat.p': 'Catalog electronic full-stack folosit de Gimnaziul Cașunca. Părinții și elevii văd notele și mediile pe ambele semestre după IDNP, fără cont. Profesorii adaugă, editează și importă (CSV) elevi și note, iar administratorul gestionează conturile și finisează anul școlar (trecerea în clasa următoare, cu export și anulare). Autentificare JWT cu roluri, limitarea încercărilor la login și la căutarea după IDNP, design nou adaptat pentru mobil. <a href="https://github.com/Gimnaziul-Casunca/GimnaziulCasunca" target="_blank">Repository GitHub</a> · <a href="https://gimnaziulcasunca.vercel.app/" target="_blank">site</a>. <b>Testați fără autentificare:</b> introduceți IDNP-ul demo <b>1234567890123</b> (elev de test cu note pe ambele semestre).',
      'pf.php.t': 'Aplicații web în PHP Laravel',
      'pf.php.p': 'Am realizat mai multe pagini web în PHP pentru a-mi demonstra abilitățile. Prima pagină arată autentificarea și înregistrarea utilizatorului. A doua arată feedback-ul utilizatorului și comentariile anterioare. Ultima este un exemplu CRUD cu validarea datelor și mesaj de confirmare. <a href="https://github.com/CojocaruLiviu/PhpProj" target="_blank">Link GitHub la proiectele PHP</a>.',
      'pf.taxi.t': 'Site de taxi',
      'pf.taxi.p': 'Am creat un site pentru rezervarea online a taxiului. Site-ul are un formular în care utilizatorii aleg tipul mașinii. Detaliile rezervării sunt trimise unui bot Telegram, astfel încât proprietarul poate vedea cererea și contacta clientul. În plus, utilizatorii pot lăsa feedback despre serviciu, există o galerie și site-ul este disponibil în două limbi.',
      'pf.taxi.l': 'link la site',
      'edu.title': 'Studii',
      'edu.uni.h': 'Studii universitare ' + muted('la USARB'),
      'edu.uni.p': 'La universitate am început să studiez programarea mai aprofundat și să înțeleg mai bine procesul de scriere a codului, acumulând experiența și abilitățile necesare unui programator bun.',
      'edu.col.h': 'Colegiu ' + muted('CEITI'),
      'edu.col.p': 'La colegiu am cunoscut noțiunile de bază despre programare și limbajele de programare și am început să acumulez experiență în crearea programelor.',
      'edu.gym.h': 'Gimnaziu ' + muted('școala'),
      'edu.gym.p': 'La școală am acumulat cunoștințe generale, precum și dorința de a deveni programator.',
      'contact.title': 'Contactează-mă', 'contact.quick': 'Pentru un răspuns rapid:',
      'contact.name': 'Nume', 'contact.email': 'Adresa de email', 'contact.msg': 'Mesaj', 'contact.send': 'Trimite',
      'footer.note': 'Datele înscrise în CV sunt veridice, accept verificarea acestora.'
    },
    ru: {
      'nav.about': 'Обо мне', 'nav.portfolio': 'Портфолио', 'nav.skills': 'Навыки', 'nav.experience': 'Опыт',
      'nav.education': 'Образование', 'nav.contact': 'Контакты',
      'hero.role': 'Full Stack Developer · App Dev · Android Dev',
      'hero.ai': '<i class="fas fa-robot me-1"></i> Продвинутый AI',
      'hero.download': 'Скачать CV', 'hero.hire': 'Нанять меня',
      'about.title': 'Обо мне',
      'about.p1': 'Привет! Меня зовут Ливиу. Я окончил Бельцкий государственный университет им. Алеку Руссо. Увлекаюсь программированием, обладаю хорошими знаниями в разработке веб-приложений, в основном front-end на React, а также богатым опытом в back-end на PHP/JS. Работал с интеграциями API и настраивал базы данных под разные задачи. Я легко адаптируюсь, энергичен и всегда стремлюсь узнавать новое.',
      'about.p2': 'Я использую инструменты AI на <b>продвинутом уровне</b> в ежедневной работе: написание кода с помощью AI, prompt engineering, интеграция LLM API в приложения и автоматизация процессов — это помогает мне работать быстрее и качественнее.',
      'about.p3': 'В целом я ответственный человек: всё делаю вовремя, довожу работу до конца и не люблю тратить время впустую.',
      'bio.title': 'Био', 'bio.age': 'Возраст', 'bio.yo': 'лет', 'bio.email': 'Email', 'bio.phone': 'Телефон',
      'bio.lang': 'Языки', 'bio.live': 'Город', 'bio.city': 'Кишинёв', 'bio.exp': 'Опыт',
      'bio.years': '&gt; 3 лет', 'bio.now': 'Сейчас в', 'bio.aiv': 'Продвинутый уровень',
      'skills.title': 'Профессиональные навыки',
      'lvl.adv': 'Продвинутый', 'lvl.med': 'Средний', 'lvl.beg': 'Начальный',
      'ai.title': 'Навыки AI <span class="ai-level">Продвинутый</span>',
      'ai.intro': 'Я работаю с AI на продвинутом уровне и использую его ежедневно как инженерный инструмент, чтобы быстрее создавать, отлаживать и выпускать программы.',
      'ai.c1t': 'Разработка с AI', 'ai.c1p': 'Написание кода, рефакторинг, code review и отладка с помощью AI-агентов и ассистентов.',
      'ai.c2t': 'Prompt Engineering', 'ai.c2p': 'Чёткие, структурированные промпты и контекст для надёжных и качественных результатов.',
      'ai.c3t': 'Интеграция LLM', 'ai.c3p': 'Интеграция LLM API в веб-приложения и ботов: чат, генерация текста, извлечение данных.',
      'ai.c4t': 'Автоматизация', 'ai.c4p': 'Автоматизация рутинных задач и бизнес-процессов с помощью AI-агентов и скриптов.',
      'exp.title': 'Опыт работы',
      'exp.panda.h': 'Manager/Developer/QA ' + muted('в Panda Tour') + badge('Сейчас'),
      'exp.panda.d': '24 февраля 2026 - настоящее время',
      'exp.panda.p': 'Совмещаю операционное управление, разработку и QA в туристической компании. Автоматизирую управление ценами на экскурсии, группами покупателей и комиссиями агентств через REST API компании (скрипты на Python), заменяя рутинную ручную работу в админ-панели, и отвечаю за QA платформы бронирования, включая автоматические UI-тесты. Создал внутреннюю базу знаний и AI-агентов (Claude Code), которые позволяют команде быстро и единообразно выполнять повторяющиеся операции.',
      'exp.free.h': 'Full-Stack Developer, веб- и Telegram-приложения ' + muted('Фриланс'),
      'exp.free.d': 'Апрель 2025 - Ноябрь 2025',
      'exp.free.p1': 'Разработал ' + a(DOC_TG, 'Telegram Mini App') + ' для аренды и покупки виртуальных номеров (React, TypeScript, Prisma, PostgreSQL): аккаунты пользователей, пополнение баланса криптовалютой, настраиваемые комиссии, интерфейс RO/EN, светлая и тёмная темы.',
      'exp.free.p2': 'Разработал веб-казино с модульной системой контента: тексты и изображения на всём сайте управляются из базы данных, без изменений в коде.',
      'exp.free.p3': 'Сейчас переделываю эти проекты как ' + a(GH_RBN, 'личный проект') + ' с более чистой архитектурой и расширенным функционалом.',
      'exp.ven.h': 'Full-Stack developer React/Php ' + muted('в VenTechMedia'),
      'exp.ven.d': 'Февраль 2024 - Март 2025',
      'exp.ven.p': 'Разработал CRM компании «под ключ»: спроектировал и реализовал всю back-end логику (PHP), включая систему прав на основе ролей и подролей, и значительную часть front-end на React с компонентами MUI и сложными сценариями страниц.',
      'exp.uni.h': 'Junior Java Developer ' + muted('в Unifun'),
      'exp.uni.d': 'Сентябрь 2023 - Ноябрь 2023',
      'exp.uni.p': 'Разрабатывал и поддерживал функционал на Java в нескольких проектах компании, работая с существующей кодовой базой в составе команды разработки.',
      'exp.hal.h': 'Web Developer ' + muted('в Halley Soft'),
      'exp.hal.d': 'Октябрь 2022 - Декабрь 2022',
      'exp.hal.p': 'Университетская практика: находил и исправлял ошибки в веб-редакторе текста (HTML, JavaScript).',
      'exp.mob.h': 'Разработка мобильных приложений ' + muted('курсы в USARB'),
      'exp.mob.d': 'Январь 2023 - Май 2023',
      'exp.mob.p': 'Создал Android-приложение в стиле Instagram (Java, Android Studio) с регистрацией, авторизацией и загрузкой фотографий через Firebase.',
      'exp.calc.h': 'Веб-калькулятор на курсе по сетям ' + muted('курсы в USARB'),
      'exp.calc.d': 'Сентябрь 2022 - Декабрь 2022',
      'exp.calc.p': 'Создал веб-калькулятор (HTML, JavaScript), который автоматически решает задачи курса по IP-адресации и маскам подсети, ускоряя проверку и снижая количество ошибок в расчётах.',
      'exp.test.h': 'Автоматическое тестирование мобильных приложений ' + muted('курсовая и дипломная работа в USARB'),
      'exp.test.d': 'Сентябрь 2021 - Май 2023',
      'exp.test.p': 'Курсовая и дипломная работа: автоматическое тестирование мобильного приложения MyBalti с помощью трёх разных инструментов, включая Appium. Диплом защищён на оценку 10.',
      'pf.title': 'Портфолио',
      'pf.bm.t': 'Birthday Manager: Telegram Mini App и бот',
      'pf.bm.p': 'Полностью рабочее приложение для дней рождения, которое работает внутри Telegram как Mini App и в любом браузере. Людей добавляешь один раз, а в нужный день бот автоматически отправляет сообщение в Telegram с именем и возрастом, в выбранное время (по умолчанию 12:00, Europe/Chisinau, переход на летнее время учитывается). Необязательное напоминание за день, кнопка <b>🔁 Повторить через X ч</b> под каждым сообщением, панель с сегодняшними и ближайшими днями рождения, поиск, сортировка, фильтры, экспорт CSV, румынский / русский / английский (интерфейс и сообщения бота), светлая / тёмная / авто тема. Сделано на Next.js 16, React 19, TypeScript и Tailwind; данные в <b>Supabase</b> (PostgreSQL с row-level security); хостинг на <b>Vercel</b>, Vercel Cron для ежечасной проверки и опциональный кеш Upstash Redis. Безопасность: HMAC-проверка <code>initData</code> Telegram, подписанные сессии, лимиты запросов и квоты на аккаунт, юнит-тесты на Vitest. Исходный код в приватном репозитории, доступен по запросу.',
      'pf.tg.t': 'Веб-приложение Telegram для покупки номеров',
      'pf.tg.p': 'Создал веб-приложение Telegram для покупки номеров. Доступно в моём <a href="' + GH_RBN + '" target="_blank">репозитории</a> GitHub: база данных Prisma для пользователей, пополнение баланса криптовалютой, светлая/тёмная тема, выбор языка ro/en и настройки комиссий с использованием Cloudflare API tunnel.',
      'pf.calc.t': 'Веб-калькулятор для сетей',
      'pf.calc.p': 'Создал веб-калькулятор, который решает задачи преподавателя UTM, ведущего курс по сетям.',
      'pf.calc.l': 'Ссылка на калькулятор в Git',
      'pf.and.t': 'Android-приложение с Firebase',
      'pf.and.p': 'Создал Android-приложение в Android Studio с входом, регистрацией и загрузкой фотографий. Доступно в моём <a href="https://github.com/CojocaruLiviu/InstaLab" target="_blank">репозитории</a> GitHub.',
      'pf.test.t': 'Автоматическое тестирование мобильных приложений',
      'pf.test.p': 'Выполнение шагов автоматического тестирования приложения MyBalti с помощью Appium. <b>Диплом защищён на 10, общий балл 9,11.</b>',
      'pf.test.l': '<a href="' + LIC + '" target="_blank">Ссылка на дипломную работу</a> и <a href="' + DIP + '" target="_blank">ссылка на диплом</a>',
      'pf.cat.t': 'Онлайн-журнал школы: Gimnaziul Cașunca',
      'pf.cat.p': 'Full-stack электронный журнал, который используется в гимназии Cașunca. Родители и ученики видят оценки и средние баллы за оба семестра по IDNP, без регистрации. Учителя добавляют, редактируют и импортируют (CSV) учеников и оценки; администратор управляет аккаунтами и завершает учебный год (перевод в следующий класс, с экспортом и отменой). JWT-авторизация с ролями, ограничение попыток входа и поиска по IDNP, новый адаптивный дизайн. <a href="https://github.com/Gimnaziul-Casunca/GimnaziulCasunca" target="_blank">Репозиторий GitHub</a> · <a href="https://gimnaziulcasunca.vercel.app/" target="_blank">сайт</a>. <b>Проверьте без входа:</b> введите демо-IDNP <b>1234567890123</b> (тестовый ученик с оценками за оба семестра).',
      'pf.php.t': 'Веб-приложения на PHP Laravel',
      'pf.php.p': 'Создал несколько веб-страниц на PHP, чтобы продемонстрировать свои навыки. Первая — вход и регистрация пользователя. Вторая — отзывы пользователя и предыдущие комментарии. Последняя — пример CRUD с проверкой данных и сообщением об успешных изменениях. <a href="https://github.com/CojocaruLiviu/PhpProj" target="_blank">Ссылка на PHP-проекты в GitHub</a>.',
      'pf.taxi.t': 'Сайт такси',
      'pf.taxi.p': 'Создал сайт для онлайн-бронирования такси. На сайте есть форма выбора типа автомобиля. Детали заказа отправляются в Telegram-бот, чтобы владелец мог просмотреть заявку и связаться с клиентом. Также можно оставить отзыв о сервисе, есть галерея и выбор из двух языков.',
      'pf.taxi.l': 'ссылка на сайт',
      'edu.title': 'Образование',
      'edu.uni.h': 'Университет ' + muted('USARB'),
      'edu.uni.p': 'В университете я начал глубже изучать программирование и лучше понимать процесс написания кода, получил опыт и навыки, необходимые хорошему программисту.',
      'edu.col.h': 'Колледж ' + muted('CEITI'),
      'edu.col.p': 'В колледже я познакомился с основами программирования и языков программирования и начал набирать опыт в создании программ.',
      'edu.gym.h': 'Гимназия ' + muted('школа'),
      'edu.gym.p': 'В школе я получил общие знания, а также желание стать программистом.',
      'contact.title': 'Связаться со мной', 'contact.quick': 'Для быстрой связи:',
      'contact.name': 'Имя', 'contact.email': 'Email адрес', 'contact.msg': 'Сообщение', 'contact.send': 'Отправить',
      'footer.note': 'Данные, указанные в CV, достоверны, я согласен на их проверку.'
    }
  };

  var els = document.querySelectorAll('[data-i18n]');
  var original = new Map();
  els.forEach(function (el) { original.set(el, el.innerHTML); });

  function setLang(lang) {
    if (lang !== 'ro' && lang !== 'ru') lang = 'en';
    var dict = T[lang] || {};
    els.forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.innerHTML = (lang !== 'en' && dict[key] !== undefined) ? dict[key] : original.get(el);
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
    // refresh MDB floating labels so the notch fits the new label width
    try {
      if (window.mdb && mdb.Input) {
        document.querySelectorAll('.form-outline').forEach(function (f) {
          var inst = mdb.Input.getInstance(f);
          if (inst) inst.update();
        });
      }
    } catch (e) {}
    try { localStorage.setItem('cv-lang', lang); } catch (e) {}
  }

  document.querySelectorAll('.lang-btn').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  var saved = 'en';
  try { saved = localStorage.getItem('cv-lang') || 'en'; } catch (e) {}
  setLang(saved);
})();
