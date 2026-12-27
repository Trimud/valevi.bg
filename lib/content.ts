export type Locale = "bg" | "en";

const bg = {
  path: "/",
  brand: "Вълеви Акаунтинг",
  tagline: "Счетоводство и консултации за фирми в София",
  title: "Вълеви Акаунтинг, счетоводство и консултации в София",
  description:
    "Вълеви Акаунтинг води счетоводството на фирми и консултира собствениците им. Офис в София.",
  skip: "Към съдържанието",
  otherLanguage: { short: "EN", full: "English" },
  headline: ["Вашето счетоводство\u00a0-", "подредено и обяснено"],
  lead: [
    "Водим счетоводството на вашата фирма",
    "и отговаряме на въпросите ви, преди да решите.",
  ],
  action: "Уговорете среща",
  contents: "Съдържание",
  flow: {
    in: ["Фактура", "Договор", "Банка", "Болничен", "Касова бележка"],
    out: ["ДДС", "Ведомост", "Отчет", "Декларация", "Годишно приключване"],
  },
  year: {
    title: "Вашата счетоводна година",
    months: ["яну", "фев", "мар", "апр", "май", "юни", "юли", "авг", "сеп", "окт", "ное", "дек"],
    items: [
      { name: "Осчетоводяване", when: "всеки месец", turn: "monthly", delay: 1.4 },
      { name: "Заплати и осигуровки", when: "всеки месец", turn: "monthly", delay: 2.2 },
      { name: "ДДС", when: "всеки месец", turn: "monthly", delay: 3 },
      { name: "Данъчна декларация", when: "до 30 юни", turn: "t-jun", delay: 6.6 },
      { name: "Финансов отчет", when: "до 30 септември", turn: "t-sep", delay: 10.4 },
    ],
  },
  services: {
    nav: "Услуги",
    title: "Какво поемаме",
    note: "Повечето работа се повтаря всеки месец. Останалото идва веднъж в годината или когато фирмата се променя.",
    items: [
      {
        name: "Текущо счетоводство",
        when: "всеки месец",
        text: "Осчетоводяваме документите и следим какво липсва.",
      },
      {
        name: "Заплати и осигуровки",
        when: "всеки месец",
        text: "Договори, ведомости, болнични и декларациите към тях.",
      },
      {
        name: "ДДС",
        when: "всеки месец",
        text: "Дневници и справка-декларация, проверени преди подаване.",
      },
      {
        name: "Годишно приключване",
        when: "веднъж годишно",
        text: "Финансов отчет и данъчна декларация, с обяснение на резултата.",
      },
      {
        name: "Регистрация и промени",
        when: "при нужда",
        text: "Нова фирма, нов съдружник, нов адрес или закриване.",
      },
    ],
  },
  advice: {
    title: "Договорът може да почака един разговор",
    text: "Даваме финансови, икономически и счетоводни консултации преди сделка, назначаване или промяна във фирмата.",
    alt: "Ръце с химикалка над документ на дървена маса",
  },
  questions: {
    nav: "Въпроси",
    title: "Какво питат собствениците",
    items: [
      {
        q: "Да се регистрирам ли по ДДС?",
        a: "Гледаме кои са клиентите ви, какво купувате и как регистрацията ще промени цените ви.",
      },
      {
        q: "Заплата или дивидент?",
        a: "Сравняваме двата варианта с вашите числа: данък, осигуровки и какво остава за вас.",
      },
      {
        q: "ЕООД или свободна професия?",
        a: "Подреждаме разликите в данъците, отговорността и администрацията.",
      },
      {
        q: "Мога ли да наема още един човек?",
        a: "Смятаме пълния разход за работното място, а не само заплатата.",
      },
    ],
  },
  meeting: {
    nav: "Контакти",
    title: "Първа среща",
    alt: "Улица в центъра на София",
    bring: [
      "Вземете последния си годишен отчет, ако имате.",
      "Донесете договора или решението, което обмисляте.",
      "Запишете си въпросите предварително.",
    ],
  },
  contact: {
    phone: "Телефон",
    email: "Имейл",
    address: "Адрес",
    hours: "Работно време",
    missing: {
      phone: "[телефон]",
      email: "[имейл]",
      street: "[улица и номер]",
      hours: "[дни и часове]",
    },
  },
};

const en: typeof bg = {
  path: "/en",
  brand: "Valevi Accounting",
  tagline: "Accounting and consulting for companies in Sofia",
  title: "Valevi Accounting, bookkeeping and consulting in Sofia",
  description:
    "Valevi Accounting keeps companies’ accounts and advises their owners. Office in Sofia.",
  skip: "Skip to content",
  otherLanguage: { short: "БГ", full: "Български" },
  headline: ["Your accounting,", "in\u00a0order and explained"],
  lead: [
    "We keep your company’s accounts",
    "and answer your questions before you decide.",
  ],
  action: "Arrange a meeting",
  contents: "Contents",
  flow: {
    in: ["Invoice", "Contract", "Bank", "Sick note", "Receipt"],
    out: ["VAT", "Payslip", "Report", "Tax return", "Year-end closing"],
  },
  year: {
    title: "Your accounting year",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    items: [
      { name: "Bookkeeping", when: "every month", turn: "monthly", delay: 1.4 },
      { name: "Payroll and social security", when: "every month", turn: "monthly", delay: 2.2 },
      { name: "VAT", when: "every month", turn: "monthly", delay: 3 },
      { name: "Tax return", when: "by 30 June", turn: "t-jun", delay: 6.6 },
      { name: "Financial statements", when: "by 30 September", turn: "t-sep", delay: 10.4 },
    ],
  },
  services: {
    nav: "Services",
    title: "What we take on",
    note: "Most of the work repeats every month. The rest comes once a year, or when the company changes.",
    items: [
      {
        name: "Bookkeeping",
        when: "every month",
        text: "We record your documents and tell you what is missing.",
      },
      {
        name: "Payroll and social security",
        when: "every month",
        text: "Contracts, payslips, sick leave and the declarations that go with them.",
      },
      {
        name: "VAT",
        when: "every month",
        text: "Ledgers and the VAT return, checked before filing.",
      },
      {
        name: "Year-end closing",
        when: "once a year",
        text: "Financial statements and the tax return, with the result explained.",
      },
      {
        name: "Registration and changes",
        when: "when needed",
        text: "A new company, partner or address, or closing down.",
      },
    ],
  },
  advice: {
    title: "The contract can wait for one conversation",
    text: "We give financial, economic and accounting advice before a deal, a new hire or a change in the company.",
    alt: "Hands holding a pen over a document on a wooden table",
  },
  questions: {
    nav: "Questions",
    title: "What owners ask us",
    items: [
      {
        q: "Should I register for VAT?",
        a: "We look at who your clients are, what you buy and how registration would change your prices.",
      },
      {
        q: "Salary or dividend?",
        a: "We compare both using your numbers: tax, social security and what is left for you.",
      },
      {
        q: "A company or freelancing?",
        a: "We set out the differences in tax, liability and paperwork.",
      },
      {
        q: "Can I afford one more person?",
        a: "We work out the full cost of the job, not only the salary.",
      },
    ],
  },
  meeting: {
    nav: "Contact",
    title: "First meeting",
    alt: "A street in the centre of Sofia",
    bring: [
      "Bring your latest annual report, if you have one.",
      "Bring the contract or decision you are considering.",
      "Write your questions down beforehand.",
    ],
  },
  contact: {
    phone: "Phone",
    email: "Email",
    address: "Address",
    hours: "Opening hours",
    missing: {
      phone: "[phone]",
      email: "[email]",
      street: "[street and number]",
      hours: "[days and hours]",
    },
  },
};

export const content = { bg, en };
