// Bilingual content dictionary (English + Persian) for the whole site.
// Every visible string lives here so the language toggle can swap the entire
// page — including layout direction (LTR/RTL).

export type Lang = "en" | "fa";

export const LANGS: Lang[] = ["en", "fa"];
export const dir = (lang: Lang): "ltr" | "rtl" => (lang === "fa" ? "rtl" : "ltr");

type Content = {
  htmlLang: string;
  nav: { about: string; courses: string; method: string; lessons: string; faq: string; contact: string };
  toggleLabel: string; // label shown on the button to switch to the OTHER language
  hero: {
    eyebrow: string;
    title: string;
    name: string;
    tagline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    scroll: string;
  };
  highlights: string[];
  about: { eyebrow: string; title: string; paras: string[] };
  courses: {
    eyebrow: string;
    title: string;
    items: { title: string; body: string }[];
    cta: string;
  };
  method: {
    eyebrow: string;
    title: string;
    points: { title: string; body: string }[];
  };
  lessons: { eyebrow: string; title: string; intro: string };
  faq: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  contact: {
    eyebrow: string;
    title: string;
    body: string;
    button: string;
    note: string;
  };
  footer: { tagline: string; rights: string };
};

export const dict: Record<Lang, Content> = {
  en: {
    htmlLang: "en",
    nav: {
      about: "About",
      courses: "Courses",
      method: "Method",
      lessons: "Lessons",
      faq: "FAQ",
      contact: "Contact",
    },
    toggleLabel: "فارسی",
    hero: {
      eyebrow: "IELTS & English Coaching",
      title: "IELTS with Shamim",
      name: "Shamim Esfandiyar",
      tagline:
        "English and IELTS taught with clarity, warmth, and everyday language you'll actually use.",
      ctaPrimary: "Book a Session",
      ctaSecondary: "Explore Courses",
      scroll: "Scroll to about",
    },
    highlights: [
      "All levels · A1 to C2",
      "IELTS · all four modules",
      "Bilingual · English & Persian",
      "Online · learn from anywhere",
    ],
    about: {
      eyebrow: "About Shamim",
      title: "Learn English with someone who makes it click",
      paras: [
        "Shamim Esfandiyar is an English and IELTS teacher who has built a following of thousands of learners by turning everyday English — real vocabulary, idioms and grammar — into lessons that actually stick.",
        "She teaches in both English and Persian, so nothing gets lost along the way. Beginners and advanced students alike get clear explanations, practical examples and steady encouragement.",
        "Whether you're preparing for the IELTS exam or building your English from the ground up, Shamim meets you where you are and takes you where you want to go.",
      ],
    },
    courses: {
      eyebrow: "Courses",
      title: "Programs for every level and goal",
      items: [
        {
          title: "IELTS Preparation",
          body: "Full preparation across all four modules — Listening, Reading, Writing and Speaking — with strategies, practice and feedback to reach your target band.",
        },
        {
          title: "Pre-IELTS",
          body: "Build the vocabulary, grammar and confidence you need before stepping into a full IELTS course.",
        },
        {
          title: "General English · A1–C2",
          body: "Structured general English from absolute beginner to advanced, covering all four skills at a pace that suits you.",
        },
        {
          title: "Kids & Teens",
          body: "Friendly, engaging lessons designed for younger learners to build strong English foundations early.",
        },
        {
          title: "English for Your Career",
          body: "Specialised English tailored to your job or field, focused on the language you actually use at work.",
        },
        {
          title: "Private & Group Lessons",
          body: "One-to-one or small-group sessions, planned around your goals, schedule and level.",
        },
      ],
      cta: "Enquire",
    },
    method: {
      eyebrow: "Method",
      title: "How Shamim teaches",
      points: [
        {
          title: "Real, usable English",
          body: "Lessons are built around the vocabulary, idioms and expressions native speakers actually use — not word lists you'll forget.",
        },
        {
          title: "Explained in two languages",
          body: "Concepts are explained in both English and Persian, so you understand deeply and never feel stuck.",
        },
        {
          title: "All four skills",
          body: "Listening, reading, writing and speaking are trained together, so your English grows evenly and naturally.",
        },
        {
          title: "Personal and encouraging",
          body: "You get honest feedback, steady support and a plan shaped around your own goals and pace.",
        },
      ],
    },
    lessons: {
      eyebrow: "Lessons",
      title: "A taste of the lessons",
      intro:
        "A glimpse of the bite-sized English lessons Shamim shares every day — vocabulary, idioms and grammar, explained simply in English and Persian.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Good to know",
      items: [
        {
          q: "Do you teach complete beginners?",
          a: "Yes. Courses run from A1 (absolute beginner) all the way to C2 (advanced) — everyone is welcome.",
        },
        {
          q: "Are lessons online or in person?",
          a: "Lessons can be arranged online, so you can learn from anywhere. Message on Instagram to find a time that works.",
        },
        {
          q: "Do you offer private lessons?",
          a: "Yes — one-to-one and small-group sessions are available, planned around your level and goals.",
        },
        {
          q: "Can you help me prepare for IELTS?",
          a: "Absolutely. There are dedicated IELTS and Pre-IELTS programs covering all four modules with strategy and practice.",
        },
        {
          q: "Which language are lessons in?",
          a: "Both English and Persian — English for immersion, and Persian whenever a clear explanation helps.",
        },
        {
          q: "How do I start?",
          a: "Send a direct message on Instagram with your level and goal, and Shamim will help you find the right course.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Start learning today",
      body: "The quickest way to reach Shamim is on Instagram. Send a message with your current level and what you'd like to achieve, and you'll get a friendly reply.",
      button: "Message @ielts_with_shamim",
      note: "When you reach out, mention your level (or IELTS target), your goal, and your availability so Shamim can point you to the right course.",
    },
    footer: {
      tagline: "English & IELTS, taught with clarity and heart.",
      rights: "All rights reserved.",
    },
  },

  fa: {
    htmlLang: "fa",
    nav: {
      about: "درباره",
      courses: "دوره‌ها",
      method: "روش تدریس",
      lessons: "نمونه درس‌ها",
      faq: "سؤالات",
      contact: "تماس",
    },
    toggleLabel: "English",
    hero: {
      eyebrow: "آموزش آیلتس و زبان انگلیسی",
      title: "آیلتس با شمیم",
      name: "شمیم اسفندیار",
      tagline:
        "انگلیسی و آیلتس را شفاف، صمیمی و با زبان کاربردیِ روزمره یاد بگیرید.",
      ctaPrimary: "رزرو جلسه",
      ctaSecondary: "مشاهده دوره‌ها",
      scroll: "رفتن به بخش درباره",
    },
    highlights: [
      "همه‌ی سطوح · A1 تا C2",
      "آیلتس · هر چهار مهارت",
      "دو زبانه · انگلیسی و فارسی",
      "آنلاین · از هر کجا",
    ],
    about: {
      eyebrow: "درباره شمیم",
      title: "انگلیسی را با کسی یاد بگیرید که مطلب را جا می‌اندازد",
      paras: [
        "شمیم اسفندیار مدرس زبان انگلیسی و آیلتس است که با تبدیل انگلیسیِ روزمره — واژگان واقعی، اصطلاحات و گرامر — به درس‌هایی ماندگار، هزاران زبان‌آموز را همراه خود کرده است.",
        "او هم به انگلیسی و هم به فارسی تدریس می‌کند تا هیچ نکته‌ای از قلم نیفتد. زبان‌آموزان مبتدی و پیشرفته، هر دو، توضیح‌های روشن، مثال‌های کاربردی و انگیزه‌ای پیوسته دریافت می‌کنند.",
        "چه برای آزمون آیلتس آماده می‌شوید و چه انگلیسی را از پایه می‌سازید، شمیم از همان جایی که هستید آغاز می‌کند و شما را به جایی که می‌خواهید می‌رساند.",
      ],
    },
    courses: {
      eyebrow: "دوره‌ها",
      title: "دوره‌هایی برای هر سطح و هر هدف",
      items: [
        {
          title: "آمادگی آیلتس",
          body: "آمادگی کامل برای هر چهار مهارت — شنیداری، خواندن، نوشتن و مکالمه — همراه با تکنیک، تمرین و بازخورد برای رسیدن به نمره‌ی هدف.",
        },
        {
          title: "پیش‌آیلتس",
          body: "پیش از ورود به دوره‌ی اصلی آیلتس، واژگان، گرامر و اعتمادبه‌نفس لازم را بسازید.",
        },
        {
          title: "انگلیسی عمومی · A1 تا C2",
          body: "انگلیسی عمومی و پله‌به‌پله از مبتدی مطلق تا پیشرفته، با پوشش هر چهار مهارت و متناسب با ریتم شما.",
        },
        {
          title: "کودکان و نوجوانان",
          body: "درس‌های جذاب و صمیمی برای زبان‌آموزان خردسال و نوجوان تا از همان ابتدا پایه‌ای قوی بسازند.",
        },
        {
          title: "انگلیسی برای شغل شما",
          body: "انگلیسی تخصصی و متناسب با شغل یا رشته‌ی شما، با تمرکز بر زبانی که واقعاً در محیط کار به آن نیاز دارید.",
        },
        {
          title: "کلاس خصوصی و گروهی",
          body: "جلسات خصوصی یا گروه‌های کوچک، برنامه‌ریزی‌شده بر اساس هدف، زمان و سطح شما.",
        },
      ],
      cta: "درخواست مشاوره",
    },
    method: {
      eyebrow: "روش تدریس",
      title: "شمیم چطور تدریس می‌کند",
      points: [
        {
          title: "انگلیسیِ واقعی و کاربردی",
          body: "درس‌ها حول واژگان، اصطلاحات و عبارت‌هایی ساخته می‌شوند که انگلیسی‌زبان‌ها واقعاً به‌کار می‌برند — نه فهرست‌هایی که زود فراموش می‌شوند.",
        },
        {
          title: "توضیح به دو زبان",
          body: "مفاهیم هم به انگلیسی و هم به فارسی توضیح داده می‌شوند تا عمیق یاد بگیرید و هرگز گیر نکنید.",
        },
        {
          title: "هر چهار مهارت",
          body: "شنیدن، خواندن، نوشتن و صحبت‌کردن با هم تمرین می‌شوند تا زبان شما یکدست و طبیعی رشد کند.",
        },
        {
          title: "شخصی و دلگرم‌کننده",
          body: "بازخورد صادقانه، حمایت پیوسته و برنامه‌ای متناسب با هدف و ریتم خودتان دریافت می‌کنید.",
        },
      ],
    },
    lessons: {
      eyebrow: "نمونه درس‌ها",
      title: "نمونه‌ای از درس‌ها",
      intro:
        "نگاهی به درس‌های کوتاه و روزانه‌ی شمیم — واژگان، اصطلاحات و گرامر، با زبانی ساده به انگلیسی و فارسی.",
    },
    faq: {
      eyebrow: "سؤالات متداول",
      title: "خوب است بدانید",
      items: [
        {
          q: "آیا به مبتدی‌های کامل هم آموزش می‌دهید؟",
          a: "بله. دوره‌ها از سطح A1 (مبتدی مطلق) تا C2 (پیشرفته) را پوشش می‌دهند و همه خوش‌آمدند.",
        },
        {
          q: "کلاس‌ها آنلاین است یا حضوری؟",
          a: "کلاس‌ها به‌صورت آنلاین قابل برگزاری است تا از هر جایی یاد بگیرید. برای هماهنگی زمان در اینستاگرام پیام دهید.",
        },
        {
          q: "آیا کلاس خصوصی دارید؟",
          a: "بله — جلسات خصوصی و گروه‌های کوچک، متناسب با سطح و هدف شما، موجود است.",
        },
        {
          q: "می‌توانید برای آیلتس کمکم کنید؟",
          a: "قطعاً. دوره‌های اختصاصی آیلتس و پیش‌آیلتس با پوشش هر چهار مهارت، تکنیک و تمرین موجود است.",
        },
        {
          q: "کلاس‌ها به چه زبانی است؟",
          a: "هم انگلیسی و هم فارسی — انگلیسی برای غرق‌شدن در زبان و فارسی هر جا که توضیحِ روشن‌تر لازم باشد.",
        },
        {
          q: "چطور شروع کنم؟",
          a: "در اینستاگرام دایرکت بدهید و سطح و هدف‌تان را بنویسید تا شمیم دوره‌ی مناسب را به شما معرفی کند.",
        },
      ],
    },
    contact: {
      eyebrow: "تماس",
      title: "از همین امروز شروع کنید",
      body: "سریع‌ترین راه ارتباط با شمیم اینستاگرام است. سطح فعلی و هدف‌تان را در پیام بنویسید تا پاسخی صمیمی دریافت کنید.",
      button: "پیام به @ielts_with_shamim",
      note: "هنگام تماس، سطح خود (یا نمره‌ی هدف آیلتس)، هدف‌تان و زمان‌های در‌دسترس را ذکر کنید تا شمیم دوره‌ی مناسب را پیشنهاد دهد.",
    },
    footer: {
      tagline: "انگلیسی و آیلتس، با شفافیت و از دل.",
      rights: "همه‌ی حقوق محفوظ است.",
    },
  },
};
