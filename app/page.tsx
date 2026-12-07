'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import WebGLScene from './WebGLScene';

const linkedInUrl = 'https://www.linkedin.com/in/alireza-oraee-0a45141b3/';
const musicChannelUrl = 'https://youtube.com/@itsjvvy';
const narrationSamples = ['DbxUVbCgJ9y', 'DR1h6-mDPVu', 'DRSUPdREU5W'].map(id => `https://www.instagram.com/reel/${id}/`);
const onCameraSamples = ['DP8NbPxjVT8', 'DPn42RHDPWU', 'DeHHnO3jUvX', 'DcO0VhrtAq_', 'DbxgKEKtvDU', 'Da4TLVEMgQR', 'DaSXctFxoLT', 'Da2OxUeJJEU', 'DYuBGMyocc7', 'DVOvi5-iE7c', 'DZDUbD_IEph'].map(id => `https://www.instagram.com/${id === 'DeHHnO3jUvX' ? 'p' : 'reel'}/${id}/`);

const content = {
  fa: {
    enter: 'ورود به جهان من',
    loading: 'تجربه تعاملی / ۲۰۲۶',
    nav: [
      ['درباره', '#about'],
      ['تجربه‌ها', '#experience'],
      ['کارها', '#work'],
      ['حرکت', '#athlete'],
      ['تماس', '#contact'],
    ],
    eyebrow: 'کریتور چندوجهی — تهران',
    nameTop: 'علیرضا',
    nameBottom: 'اورعی',
    lead: 'از ایده تا محتوا؛ از محتوا تا توجه، لید و فروش.',
    roles: ['استراتژیست خلاق', 'کریتور هوش مصنوعی', 'تولیدکننده محتوا', 'بیت‌پرودیوسر', 'ورزشکار کلیستنیکس'],
    scroll: 'برای ورود به داستان اسکرول کن',
    manifestoNote: 'یک روایت، پنج میدان',
    manifesto: ['مهارت را می‌سازم.', 'بدن را می‌سازم.', 'برند را می‌سازم.'],
    aboutKicker: 'فصل اول / هویت',
    aboutTitle: 'فقط یک ادیتور نیستم؛ کل مسیر را می‌بینم.',
    aboutBody: 'من علیرضا اورعی‌ام، استراتژیست خلاق و تولیدکنندهٔ محتوا. از سال ۱۳۹۶ در حوزهٔ مدیا کار می‌کنم: از سناریو، اجرای جلوی دوربین و نریشن تا عکاسی، فیلم‌برداری، تدوین، طراحی و ساخت موسیقی. برای برندهای B2B و B2C کمپین فروش طراحی و اجرا می‌کنم و مسیر جذب لید تا پیگیری را با CRM و اتوماسیون هوش مصنوعی می‌سازم. به کسب‌وکارهایی که تازه می‌خواهند آنلاین شروع کنند هم در انتخاب مسیر محتوا و جذب اولین مشتری‌ها مشاوره می‌دهم.',
    pillars: [
      ['CREATOR', 'ایده، تصویر، صدا و اجرا'],
      ['STRATEGIST', 'محتوا، سیستم و اثر تجاری'],
      ['ATHLETE', 'قدرت، کنترل و انضباط'],
    ],
    facts: [
      ['۳۶۰°', 'فرایند خلاق'],
      ['B2B / B2C', 'تجربه بازار'],
      ['۰۴+', 'سال تمرین جدی'],
    ],
    experienceKicker: 'فصل دوم / تجربه',
    experienceTitle: 'وقتی خلاقیت به سیستم تبدیل می‌شود.',
    experiences: [
      ['اسفند ۱۴۰۴ تا مهر ۱۴۰۵', 'آقای تأسیسات', 'سرپرست تولید محتوا · فریلنس', 'هدایت تولید محتوای کمپین‌های فروش اینستاگرام و اتصال مسیر دریافت درخواست به CRM و پیگیری تیم فروش.'],
      ['خرداد ۱۴۰۱ تا اکنون', 'میتراوین', 'مدیر شبکه‌های اجتماعی و تولیدکنندهٔ محتوا · پروژه‌ای', 'تولید محتوای آموزشی، صنعتی و محصول‌محور برای بازار تخصصی رنگ و لمینیت پروفیل‌های UPVC.'],
      ['SELECTED', 'ECU تهران / فرش فستیوال / آروان تراول', 'تولید محتوا و اجرا', 'سناریو، نریشن، مدیریت اینستاگرام و تولید محتوای پروژه‌ای در فضاهای متفاوت.'],
      ['SPORT', 'Irisin Sport Club', 'کریتور ورزشی', 'تولید محتوای کلیستنیکس و کراس‌فیت، آموزش حرکات و معرفی کلاس‌ها.'],
    ],
    workKicker: 'فصل سوم / کارهای منتخب',
    workTitle: 'زیبا، اما متصل به هدف.',
    workIntro: 'هر خروجی باید بخشی از یک سیستم بزرگ‌تر باشد؛ از Hook تا CTA و از ورودی تا پیگیری.',
    portfolioLabel: 'آرشیو نمونه‌کارها / ۱۲ دسته',
    portfolioTitle: 'نمونه‌کارها را بر اساس تخصص ببین.',
    portfolioNote: 'طراحی‌ها را مستقیم در آرشیو ببینید؛ نمونه‌های اجرا و نریشن به پست‌های اصلی اینستاگرام پیوند دارند.',
    portfolioReady: 'هنوز نمونه‌ای در این دسته منتشر نشده است.',
    sampleLabel: 'نمونه',
    samplePlatform: 'اینستاگرام',
    portfolioCategories: [
      ['نمونه‌کار تصویربرداری', 'CINEMATOGRAPHY'],
      ['نمونه‌کار ادیت ویدیو', 'VIDEO EDITING'],
      ['نمونه‌کار طراحی لوگو', 'LOGO DESIGN'],
      ['نمونه‌کار طراحی هویت بصری', 'VISUAL IDENTITY'],
      ['نمونه‌کار گرافیکی', 'GRAPHIC DESIGN'],
      ['نمونه‌کار طراحی بسته‌بندی', 'PACKAGING'],
      ['نمونه‌کار بنر و بیلبورد', 'OUTDOOR / OOH'],
      ['نمونه‌کار دیالوگ و Voice-over', 'VOICE / NARRATION'],
      ['نمونه‌کار اجرا جلوی دوربین', 'ON-CAMERA'],
      ['نمونه‌کار دستیار هوش مصنوعی', 'AI AGENT'],
      ['نمونه‌کار سیستم فروش و پیگیری CRM', 'CRM / FOLLOW-UP'],
      ['نمونه‌کار آهنگسازی', 'MUSIC PRODUCTION'],
    ],
    projects: [
      ['01', 'سیستم محتوا و فروش', 'آقای تأسیسات', 'طراحی جریان یکپارچه محتوا، فرم، پاک‌سازی لید، پرونده مشتری و توزیع ساخت‌یافته میان تیم فروش.', ['CONTENT SYSTEM', 'CRM', 'LEAD FLOW']],
      ['02', 'کمپین تعویض کولر', 'CREATIVE → CONVERSION', 'ایده کمپین، تیزر، کاروسل، لندینگ چهارمرحله‌ای و اتصال ورودی به فرایند پیگیری فروش.', ['CAMPAIGN', 'LANDING', 'CTA']],
      ['03', 'دستیار فروش هوش مصنوعی', 'R&D', 'طراحی جریان پاسخ‌گویی هوشمند دایرکت برای قیمت، انتخاب محصول، شرایط اقساط و تحویل لید به انسان.', ['AI CREATOR', 'AUTOMATION', 'R&D']],
    ],
    athleteKicker: 'فصل چهارم / بدن',
    athleteTitle: 'کنترل بدن، تمرین کنترل ذهن است.',
    athleteBody: 'حدود چهار سال تمرین جدی در قدرت و کنترل بدن. کلیستنیکس برای من فقط ورزش نیست؛ آزمایشگاه صبر، تکرار و ساختن است.',
    athleteLabels: ['HANDSTAND', 'STRENGTH', 'CONTROL', 'PROGRESS'],
    skillsKicker: 'فصل پنجم / جعبه‌ابزار',
    skillsTitle: 'استراتژی، دوربین، ادیت، صدا و سیستم.',
    skillGroups: [
      ['CREATE', ['Creative Direction', 'Scriptwriting', 'Videography', 'Video Editing', 'Graphic Design', 'Voice-over']],
      ['GROW', ['Content Strategy', 'Social Media', 'Campaigns', 'Hook & CTA', 'B2B / B2C', 'Lead Generation']],
      ['BUILD', ['AI Workflows', 'Google Sheets CRM', 'Make / Automation', 'Product Database', 'FL Studio', 'Calisthenics Coaching']],
    ],
    tools: 'Premiere Pro · DaVinci Resolve · After Effects · Photoshop · Illustrator · FL Studio · Google Sheets · Make · AI Tools',
    aiKicker: 'AI × SOUND',
    aiTitle: 'بین الگوریتم و ضرب.',
    aiBody: 'هوش مصنوعی را به‌عنوان یک همکار خلاق برای ایده، تصویر و سیستم تجربه می‌کنم؛ موسیقی را هم با FL Studio به فضای روایت اضافه می‌کنم. این بخش با پروژه‌های آینده رشد خواهد کرد.',
    contactKicker: 'آخرین فصل / شروع بعدی',
    contactTitle: 'بیایید چیزی بسازیم که دیده شود و اثر بگذارد.',
    contactBody: 'برای همکاری در استراتژی محتوا، تولید ویدیو، کمپین، سیستم‌های محتوا و پروژه‌های خلاق آماده‌ام.',
    linksNote: 'برای همکاری یا دیدن سوابق بیشتر، در لینکدین پیام بدهید.',
    soundOn: 'صدا روشن',
    soundOff: 'صدا خاموش',
    footer: 'ساخته‌شده در تقاطع خلاقیت، عملکرد و تکنولوژی.',
  },
  en: {
    enter: 'ENTER MY WORLD',
    loading: 'INTERACTIVE EXPERIENCE / 2026',
    nav: [
      ['About', '#about'],
      ['Experience', '#experience'],
      ['Work', '#work'],
      ['Motion', '#athlete'],
      ['Contact', '#contact'],
    ],
    eyebrow: 'MULTIDISCIPLINARY CREATOR — TEHRAN',
    nameTop: 'ALI',
    nameBottom: 'OREI',
    lead: 'From ideas to content. From content to attention, leads, and sales.',
    roles: ['Creative Strategist', 'AI Creator', 'Content Creator', 'Beat Producer', 'Calisthenics Athlete'],
    scroll: 'SCROLL TO ENTER THE STORY',
    manifestoNote: 'ONE STORY, FIVE ARENAS',
    manifesto: ['BUILD SKILLS.', 'BUILD BODY.', 'BUILD BRAND.'],
    aboutKicker: 'CHAPTER ONE / IDENTITY',
    aboutTitle: 'I am not just an editor. I see the entire path.',
    aboutBody: "I’m Alireza Oraee, a creative strategist and multidisciplinary creator. I’ve worked in media for nearly a decade, across scriptwriting, on-camera presentation, voiceover, photography, video production, design, and music production. I plan and run sales campaigns for B2B and B2C brands and build lead capture and follow-up workflows with CRM and AI automation. I also advise businesses on getting started online, from their first content to reaching their first customers.",
    pillars: [
      ['CREATOR', 'Ideas, images, sound, and performance'],
      ['STRATEGIST', 'Content, systems, and business impact'],
      ['ATHLETE', 'Strength, control, and discipline'],
    ],
    facts: [
      ['360°', 'Creative process'],
      ['B2B / B2C', 'Market experience'],
      ['04+', 'Years of serious training'],
    ],
    experienceKicker: 'CHAPTER TWO / EXPERIENCE',
    experienceTitle: 'When creativity becomes a system.',
    experiences: [
      ['Mar–Oct 2026', 'Mr. Taasisat', 'Content Lead · Freelance', 'Led campaign content production and helped connect Instagram inquiries to lead capture, CRM records, and sales follow-up.'],
      ['Jun 2022–Present', 'Mitrawin', 'Social Media Manager & Content Creator · Freelance', 'Project-based educational, industrial, and product content for the specialist uPVC profile color and lamination market.'],
      ['SELECTED', 'ECU Tehran / Farsh Festival / Arvan Travel', 'Content & Performance', 'Scripts, narration, social management, and project-based creative production across different industries.'],
      ['SPORT', 'Irisin Sport Club', 'Sports Content Creator', 'Calisthenics and CrossFit content, movement education, and class promotion.'],
    ],
    workKicker: 'CHAPTER THREE / SELECTED WORK',
    workTitle: 'Beautiful, but connected to a goal.',
    workIntro: 'Every output should be part of a larger system—from hook to CTA, and from incoming lead to follow-up.',
    portfolioLabel: 'PORTFOLIO ARCHIVE / 12 CATEGORIES',
    portfolioTitle: 'Explore the work by discipline.',
    portfolioNote: 'Explore the design gallery here. Performance and voice-over samples link to the original Instagram posts.',
    portfolioReady: 'No samples are published in this category yet.',
    sampleLabel: 'Sample',
    samplePlatform: 'Instagram',
    portfolioCategories: [
      ['Cinematography', 'CAMERA / DIRECTION'],
      ['Video Editing', 'EDIT / MOTION'],
      ['Logo Design', 'LOGO / MARK'],
      ['Visual Identity Design', 'BRAND / SYSTEM'],
      ['Graphic Design', 'GRAPHIC / VISUAL'],
      ['Packaging Design', 'PACK / PRODUCT'],
      ['Billboard & Banner Design', 'OUTDOOR / OOH'],
      ['Voice-over & Dialogue', 'VOICE / NARRATION'],
      ['On-camera Performance', 'CAMERA / TALENT'],
      ['AI Agent Development', 'AI / AUTOMATION'],
      ['Sales & CRM Systems', 'CRM / FOLLOW-UP'],
      ['Music Production', 'MUSIC / BEAT'],
    ],
    projects: [
      ['01', 'CONTENT & SALES SYSTEM', 'MR. TAASISAT', 'An integrated content, form, lead-cleaning, customer-record, and sales-distribution workflow.', ['CONTENT SYSTEM', 'CRM', 'LEAD FLOW']],
      ['02', 'AIR-COOLER EXCHANGE CAMPAIGN', 'CREATIVE → CONVERSION', 'Campaign idea, teasers, carousel, four-step landing flow, and structured sales follow-up.', ['CAMPAIGN', 'LANDING', 'CTA']],
      ['03', 'AI SALES ASSISTANT', 'R&D', 'A conversational direct-message flow for pricing, product guidance, installments, and human handoff.', ['AI CREATOR', 'AUTOMATION', 'R&D']],
    ],
    athleteKicker: 'CHAPTER FOUR / BODY',
    athleteTitle: 'Body control, practice for mind control.',
    athleteBody: 'Around four years of serious strength and body-control training. Calisthenics is more than sport to me—it is a laboratory for patience, repetition, and building.',
    athleteLabels: ['HANDSTAND', 'STRENGTH', 'CONTROL', 'PROGRESS'],
    skillsKicker: 'CHAPTER FIVE / TOOLKIT',
    skillsTitle: 'Strategy, camera, edit, sound, and systems.',
    skillGroups: [
      ['CREATE', ['Creative Direction', 'Scriptwriting', 'Videography', 'Video Editing', 'Graphic Design', 'Voice-over']],
      ['GROW', ['Content Strategy', 'Social Media', 'Campaigns', 'Hook & CTA', 'B2B / B2C', 'Lead Generation']],
      ['BUILD', ['AI Workflows', 'Google Sheets CRM', 'Make / Automation', 'Product Database', 'FL Studio', 'Calisthenics Coaching']],
    ],
    tools: 'Premiere Pro · DaVinci Resolve · After Effects · Photoshop · Illustrator · FL Studio · Google Sheets · Make · AI Tools',
    aiKicker: 'AI × SOUND',
    aiTitle: 'Between algorithm and beat.',
    aiBody: 'I explore AI as a creative collaborator for ideas, imagery, and systems—and use FL Studio to bring sound into the story. This space will grow with future experiments.',
    contactKicker: 'FINAL CHAPTER / THE NEXT START',
    contactTitle: "Let's build something people notice—and remember.",
    contactBody: 'Open to collaborations in content strategy, video production, campaigns, content systems, and ambitious creative work.',
    linksNote: 'For projects and collaborations, get in touch on LinkedIn.',
    soundOn: 'SOUND ON',
    soundOff: 'SOUND OFF',
    footer: 'Built at the intersection of creativity, performance, and technology.',
  },
} as const;

const assetPath = (path: string) => `${import.meta.env.BASE_URL ?? '/'}${path.replace(/^\/+/, '')}`;

const designProjects = [
  { en: "Arvan Travel", fa: "آروان تراول", typeEn: "Logo", typeFa: "لوگو", images: [{ src: new URL('./portfolio-arvan-logo.webp', import.meta.url).href, en: "Brand mark", fa: "نشان برند" }] },
  { en: "NIYATUS", fa: "NIYATUS", typeEn: "Logo & mockup", typeFa: "لوگو و موکاپ", images: [{ src: new URL('./portfolio-niyatus-logo.webp', import.meta.url).href, en: "Primary logo", fa: "لوگوی اصلی" }, { src: new URL('./portfolio-niyatus-mockup.webp', import.meta.url).href, en: "Signage mockup", fa: "موکاپ تابلو" }] },
  { en: "ROMAA", fa: "ROMAA", typeEn: "Logo & mockup", typeFa: "لوگو و موکاپ", images: [{ src: new URL('./portfolio-romaa-logo.webp', import.meta.url).href, en: "Logo variations", fa: "نسخه‌های لوگو" }, { src: new URL('./portfolio-romaa-mockup.webp', import.meta.url).href, en: "Brand applications", fa: "موکاپ کاربردهای برند" }] },
  { en: "Sheshpari", fa: "شش‌پری", typeEn: "Monogram", typeFa: "مونوگرام", images: [{ src: new URL('./portfolio-sheshpari-logo.webp', import.meta.url).href, en: "Monogram", fa: "مونوگرام" }] },
  { en: "Modern", fa: "صنایع لاستیکی مدرن", typeEn: "Product catalog", typeFa: "کاتالوگ محصول", images: [{ src: new URL('./portfolio-modern-cover.webp', import.meta.url).href, en: "Catalog cover", fa: "جلد کاتالوگ" }, { src: new URL('./portfolio-modern-products.webp', import.meta.url).href, en: "Product spread", fa: "صفحهٔ محصولات" }] },
  { en: "A1 Home", fa: "A1 Home", typeEn: "Business card & social graphics", typeFa: "کارت ویزیت و گرافیک شبکه‌های اجتماعی", images: [{ src: new URL('./portfolio-a1-card.webp', import.meta.url).href, en: "Business card mockup", fa: "موکاپ کارت ویزیت" }, { src: new URL('./portfolio-a1-social.webp', import.meta.url).href, en: "Social media covers", fa: "کاورهای شبکه‌های اجتماعی" }, { src: new URL('./portfolio-a1-brand-story.webp', import.meta.url).href, en: 'Company introduction story', fa: 'استوری معرفی شرکت' }, { src: new URL('./portfolio-a1-property-story.webp', import.meta.url).href, en: 'Property campaign story', fa: 'استوری کمپین املاک' }] },
  { en: "Travel social graphics", fa: "گرافیک صفحهٔ گردشگری", typeEn: "Social media covers", typeFa: "کاورهای شبکه‌های اجتماعی", images: [{ src: new URL('./portfolio-travel-social.webp', import.meta.url).href, en: "Travel cover series", fa: "مجموعهٔ کاورهای گردشگری" }] },
  { en: 'Karen Industrial Group', fa: 'گروه صنعتی کارن', typeEn: 'Coating & wrapping catalogue', typeFa: 'طراحی کاتالوگ رنگ و لمینیت', images: [
    { src: new URL('./portfolio-karen-cover.webp', import.meta.url).href, en: 'Catalogue cover', fa: 'جلد کاتالوگ' },
    { src: new URL('./portfolio-karen-coating.webp', import.meta.url).href, en: 'Coating spread', fa: 'صفحهٔ رنگ‌آمیزی' },
    { src: new URL('./portfolio-karen-finishes.webp', import.meta.url).href, en: 'Finishes spread', fa: 'صفحهٔ نمونهٔ روکش‌ها' },
  ] },
  { en: 'Mitrawin', fa: 'میتراوین', typeEn: 'Promotional poster', typeFa: 'پوستر تبلیغاتی', images: [{ src: new URL('./portfolio-mitrawin-poster.webp', import.meta.url).href, en: 'Mitrawin poster', fa: 'پوستر میتراوین' }] },
  { en: 'Evolve learning series', fa: 'مجموعهٔ آموزشی Evolve', typeEn: 'Social media covers', typeFa: 'کاورهای آموزشی شبکه‌های اجتماعی', images: [{ src: new URL('./portfolio-evolve-social.webp', import.meta.url).href, en: 'Selected social covers', fa: 'کاورهای منتخب' }] },
  { en: 'Arvan Travel', fa: 'آروان تراول', typeEn: 'Branded passport cover', typeFa: 'طرح چاپی جلد پاسپورت', images: [{ src: new URL('./portfolio-arvan-passport-cover.webp', import.meta.url).href, en: 'Passport cover artwork', fa: 'طرح جلد پاسپورت' }] },
  { en: 'Arvan Travel | Nowruz campaign', fa: 'آروان تراول | کمپین نوروز ۱۴۰۴', typeEn: 'Archived travel campaign graphics', typeFa: 'طراحی گرافیک کمپین گردشگری، نمونهٔ آرشیوی', images: [
    { src: new URL('./portfolio-arvan-nowruz-dubai.webp', import.meta.url).href, en: 'Dubai tour graphic', fa: 'طرح تور دبی' },
    { src: new URL('./portfolio-arvan-nowruz-istanbul.webp', import.meta.url).href, en: 'Istanbul tour graphic', fa: 'طرح تور استانبول' },
    { src: new URL('./portfolio-arvan-nowruz-antalya.webp', import.meta.url).href, en: 'Antalya tour graphic', fa: 'طرح تور آنتالیا' },
  ] },
];
const packageProjects = [
  { en: 'San Sobin', fa: 'سان سوبین', typeEn: 'Instant drink box design', typeFa: 'طراحی جعبهٔ شربت خاکشیر', images: [{ src: new URL('./portfolio-package-sansobin.webp', import.meta.url).href, en: 'Flixweed drink packaging artwork', fa: 'طرح بسته‌بندی شربت خاکشیر' }] },
  { en: 'Gold Land', fa: 'گلد لند', typeEn: 'Brake pad box design', typeFa: 'طراحی جعبهٔ لنت ترمز', images: [{ src: new URL('./portfolio-package-goldland.webp', import.meta.url).href, en: 'Brake pad packaging artwork', fa: 'طرح بسته‌بندی لنت ترمز' }] },
];

const bannerProjects = [
  { en: 'Kardeş Yadak', fa: 'کاردش یدک', typeEn: 'Automotive parts banner', typeFa: 'بنر لوازم یدکی', images: [{ src: new URL('./portfolio-kardes-banner.webp', import.meta.url).href, en: 'Kardeş Yadak banner', fa: 'بنر کاردش یدک' }] },
  { en: 'Kaya Yadak', fa: 'کایا یدک', typeEn: 'Automotive parts banner', typeFa: 'بنر لوازم یدکی', images: [{ src: new URL('./portfolio-kaya-banner.webp', import.meta.url).href, en: 'Kaya Yadak banner', fa: 'بنر کایا یدک' }] },
  { en: 'Mr. Taasisat | Airomax', fa: 'آقای تأسیسات | ایرومکس', typeEn: 'Evaporative cooler trade-in billboard', typeFa: 'بنر کمپین تعویض کولر آبی', images: [{ src: new URL('./portfolio-airomax-billboard.webp', import.meta.url).href, en: 'Airomax trade-in banner', fa: 'بنر طرح تعویض کولر ایرومکس' }]},
];

const performanceClips = [
  { src: new URL('./portfolio-performance-1.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-1.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین در تعمیرگاه', en: 'On-camera performance in a workshop' },
  { src: new URL('./portfolio-performance-2.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-2.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین، گفتار مستقیم', en: 'Direct-to-camera performance' },
  { src: new URL('./portfolio-performance-3.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-3.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین، سفر شمال', en: 'On-camera performance about a trip to northern Iran' },
  { src: new URL('./portfolio-performance-4.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-4.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین، تیزر کوتاه', en: 'On-camera performance in a short promo' },
  { src: new URL('./portfolio-performance-5.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-5.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین در فضای باز', en: 'Outdoor on-camera performance' },
  { src: new URL('./portfolio-performance-6.mp4', import.meta.url).href, poster: new URL('./portfolio-performance-6.webp', import.meta.url).href, fa: 'اجرای جلوی دوربین برای معرفی محصول', en: 'On-camera product presentation' },
];

const productionClips = [
  { src: new URL('./portfolio-production-1.mp4', import.meta.url).href, poster: new URL('./portfolio-production-1.webp', import.meta.url).href, fa: 'ویدیوی معرفی خدمات', en: 'Service explainer video' },
  { src: new URL('./portfolio-production-2.mp4', import.meta.url).href, poster: new URL('./portfolio-production-2.webp', import.meta.url).href, fa: 'ویدیوی داستانی تبلیغاتی', en: 'Narrative promotional video' },
  { src: new URL('./portfolio-production-3.mp4', import.meta.url).href, poster: new URL('./portfolio-production-3.webp', import.meta.url).href, fa: 'میتراوین | ویدیوی صنعتی', en: 'Mitrawin | Industrial video' },
  { src: new URL('./portfolio-production-4.mp4', import.meta.url).href, poster: new URL('./portfolio-production-4.webp', import.meta.url).href, fa: 'تیزر آماده‌سازی قهوه', en: 'Coffee preparation promo' },
  { src: new URL('./portfolio-production-5.mp4', import.meta.url).href, poster: new URL('./portfolio-production-5.webp', import.meta.url).href, fa: 'امیر و سام | تیزر رستوران', en: 'Amir & Sam | Restaurant promo' },
];

const originalNarrations = [
  { src: new URL('./portfolio-narration-1.mp3', import.meta.url).href, duration: '0:52' },
  { src: new URL('./portfolio-narration-2.mp3', import.meta.url).href, duration: '0:52' },
  { src: new URL('./portfolio-narration-3.mp3', import.meta.url).href, duration: '0:52' },
  { src: new URL('./portfolio-narration-4.mp3', import.meta.url).href, duration: '1:05' },
];

function pauseOtherPortfolioMedia(current: HTMLMediaElement) {
  document.querySelectorAll<HTMLMediaElement>('[data-portfolio-media]').forEach(media => {
    if (media !== current) media.pause();
  });
}

const athleteImages = [
  assetPath('/images/ali-handstand-blocks.jpg'),
  assetPath('/images/ali-handstand.jpg'),
  assetPath('/images/ali-dip.jpg'),
  assetPath('/images/ali-hang.jpg'),
];

export default function Home() {
  const [language, setLanguage] = useState<'fa' | 'en'>('fa');
  const [entered, setEntered] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [openPortfolio, setOpenPortfolio] = useState<number[]>([]);
  const [designImage, setDesignImage] = useState<{ src: string; label: string } | null>(null);
  const designDialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    let scrollFrame = 0;
    const goToGallery = () => {
      const hash = window.location.hash;
      if (hash !== '#work' && hash !== '#logo-design') return;
      setEntered(true);
      if (hash === '#logo-design') setOpenPortfolio(open => open.includes(2) ? open : [...open, 2]);
      window.cancelAnimationFrame(scrollFrame);
      scrollFrame = window.requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' });
      });
    };
    goToGallery();
    window.addEventListener('hashchange', goToGallery);
    return () => {
      window.cancelAnimationFrame(scrollFrame);
      window.removeEventListener('hashchange', goToGallery);
    };
  }, []);
  const shellRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const soundRef = useRef<import('howler').Howl | null>(null);
  const isFa = language === 'fa';
  const t = content[language];
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = isFa ? 'rtl' : 'ltr';
  }, [isFa, language]);

  useEffect(() => {
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame || document.documentElement.dataset.performance === 'eco') return;
      pointerFrame = window.requestAnimationFrame(() => {
        const shell = shellRef.current;
        if (shell) {
          shell.style.setProperty('--mouse-x', `${pointerX}px`);
          shell.style.setProperty('--mouse-y', `${pointerY}px`);
        }
        pointerFrame = 0;
      });
    };
    const onScroll = () => {
      if (!progressRef.current) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressRef.current.style.transform = `scaleX(${window.scrollY / max})`;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(pointerFrame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useLayoutEffect(() => {
    if (!entered) return;
    let cleanup = () => undefined;
    let cancelled = false;

    void (async () => {
      const gsapModule = await import('gsap');
      const triggerModule = await import('gsap/ScrollTrigger');
      if (cancelled) return;
      const gsap = gsapModule.default;
      const ScrollTrigger = triggerModule.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const context = gsap.context(() => {
        gsap.from('.hero-line', { yPercent: 120, duration: 1.25, stagger: 0.12, ease: 'power4.out' });
        gsap.from('.hero-support > *', { opacity: 0, y: 24, duration: 0.8, stagger: 0.08, delay: 0.5, ease: 'power3.out' });
        gsap.from('.hero-person', { opacity: 0, xPercent: isFa ? -10 : 10, scale: 1.06, duration: 1.5, ease: 'power3.out' });

        gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 70,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 86%', once: true },
          });
        });

        gsap.utils.toArray<HTMLElement>('.parallax-image').forEach((element) => {
          gsap.fromTo(element, { yPercent: -3 }, {
            yPercent: 3,
            ease: 'none',
            scrollTrigger: { trigger: element.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          });
        });

        if (window.innerWidth > 760) {
          const track = shellRef.current?.querySelector<HTMLElement>('.athlete-track');
          if (track) gsap.to(track, {
            x: () => (isFa ? -1 : 1) * Math.max(0, track.scrollWidth - (track.lastElementChild?.getBoundingClientRect().width || window.innerWidth * .46)),
            ease: 'none',
            scrollTrigger: { trigger: '.athlete-scroll', start: 'top top', end: 'bottom bottom', scrub: 1, invalidateOnRefresh: true },
          });
        }
      }, shellRef);

      window.setTimeout(() => ScrollTrigger.refresh(), 250);
      cleanup = () => {
        context.revert();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    })();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, [entered, isFa, language]);

  useEffect(() => () => soundRef.current?.unload(), []);

  const toggleSound = async () => {
    if (!soundRef.current) {
      const { Howl } = await import('howler');
      soundRef.current = new Howl({ src: [assetPath('/audio/go-time.m4a')], format: ['m4a'], loop: true, volume: 0, html5: true });
    }
    const sound = soundRef.current;
    if (soundOn) {
      sound.fade(sound.volume(), 0, 350);
      window.setTimeout(() => sound.pause(), 360);
      setSoundOn(false);
    } else {
      sound.play();
      sound.fade(sound.volume(), 0.2, 900);
      setSoundOn(true);
    }
  };

  return (
    <main ref={shellRef} className={`site-shell ${entered ? 'is-entered' : ''}`} dir={isFa ? 'rtl' : 'ltr'}>
      <WebGLScene />
      <div className="grain" aria-hidden="true" />
      <div className="cursor-glow" aria-hidden="true" />
      <div className="page-progress"><span ref={progressRef} /></div>

      <div className={`intro ${entered ? 'intro--hidden' : ''}`} aria-hidden={entered}>
        <div className="intro-orbit" />
        <p>{t.loading}</p>
        <div className="intro-mark">AO<span>®</span></div>
        <button type="button" onClick={() => setEntered(true)} tabIndex={entered ? -1 : 0}>
          <span>{t.enter}</span><i>↙</i>
        </button>
      </div>

      <header className="topbar">
        <a className="monogram" href="#top" aria-label="Ali Orei home">AO<span>®</span></a>
        <nav aria-label={isFa ? 'منوی اصلی' : 'Main navigation'}>
          {t.nav.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
        </nav>
        <div className="top-actions">
          <button className="sound-button" type="button" onClick={toggleSound} aria-pressed={soundOn}>
            <span className={`sound-bars ${soundOn ? 'is-playing' : ''}`} aria-hidden="true"><i /><i /><i /></span>
            {soundOn ? t.soundOn : t.soundOff}
          </button>
          <button className="language-switch" type="button" onClick={() => setLanguage(isFa ? 'en' : 'fa')} aria-label={isFa ? 'Switch to English' : 'تغییر زبان به فارسی'}>
            {isFa ? 'EN' : 'فا'}
          </button>
        </div>
      </header>

      <section className="hero section" id="top">
        <div className="hero-support">
          <p className="eyebrow">{t.eyebrow}</p>
          <p className="hero-lead">{t.lead}</p>
          <div className="hero-roles">{t.roles.map((role) => <span key={role}>{role}</span>)}</div>
        </div>
        <div className="hero-title" aria-label={`${t.nameTop} ${t.nameBottom}`}>
          <div className="hero-line-wrap"><h1 className="hero-line">{t.nameTop}</h1></div>
          <div className="hero-line-wrap"><h1 className="hero-line hero-line--accent">{t.nameBottom}</h1></div>
        </div>
        <div className="hero-person">
          <div className="hero-person-halo" />
          <img src={assetPath('/images/ali-hero-transparent-v3.png')} alt={isFa ? 'پرتره تمام‌قد علیرضا اورعی' : 'Full-length portrait of Ali Orei'} />
          <span className="hero-vertical">HIGH PERFORMANCE CREATOR</span>
        </div>
        <a className="scroll-cue" href="#manifesto"><i>↓</i><span>{t.scroll}</span></a>
        <div className="hero-counter"><span>01</span><i /><small>07</small></div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>CREATOR&nbsp;&nbsp;•&nbsp;&nbsp;STRATEGIST&nbsp;&nbsp;•&nbsp;&nbsp;ATHLETE&nbsp;&nbsp;•&nbsp;&nbsp;AI CREATOR&nbsp;&nbsp;•&nbsp;&nbsp;BEAT PRODUCER&nbsp;&nbsp;•&nbsp;&nbsp;CREATOR&nbsp;&nbsp;•&nbsp;&nbsp;STRATEGIST&nbsp;&nbsp;•&nbsp;&nbsp;ATHLETE&nbsp;&nbsp;•&nbsp;&nbsp;</div>
      </div>

      <section className="manifesto section" id="manifesto">
        <p className="section-kicker reveal">{t.manifestoNote}</p>
        <div className="manifesto-lines">
          {t.manifesto.map((line, index) => <p className={`manifesto-line ${index === 2 ? 'accent' : ''}`} key={line}>{line}</p>)}
        </div>
        <span className="manifesto-code">ATTENTION → TRUST → AUTHORITY → OPPORTUNITY</span>
      </section>

      <section className="about section" id="about">
        <div className="about-media reveal">
          <div className="image-shell image-shell--portrait"><img className="parallax-image" src={assetPath('/images/ali-heic.png')} alt={isFa ? 'پرتره علیرضا در نور طبیعی' : 'Ali in natural light'} /></div>
          <span>IDENTITY / 001</span>
        </div>
        <div className="about-copy">
          <p className="section-kicker reveal">{t.aboutKicker}</p>
          <h2 className="section-title reveal">{t.aboutTitle}</h2>
          <p className="body-copy reveal">{t.aboutBody}</p>
          <div className="pillar-list reveal">
            {t.pillars.map(([title, body], index) => (
              <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{body}</p></article>
            ))}
          </div>
        </div>
        <div className="facts-row reveal">
          {t.facts.map(([value, label]) => <div key={label}><strong>{value}</strong><span>{label}</span></div>)}
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="section-heading">
          <p className="section-kicker reveal">{t.experienceKicker}</p>
          <h2 className="section-title reveal">{t.experienceTitle}</h2>
        </div>
        <div className="experience-list">
          {t.experiences.map(([date, company, role, body], index) => (
            <article className="experience-row reveal" key={company}>
              <span className="experience-index">0{index + 1}</span>
              <span className="experience-date">{date}</span>
              <div><h3>{company}</h3><p className="experience-role">{role}</p></div>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="work section" id="work">
        <div className="work-heading">
          <p className="section-kicker reveal">{t.workKicker}</p>
          <h2 className="section-title reveal">{t.workTitle}</h2>
          <p className="body-copy reveal">{t.workIntro}</p>
        </div>
        <section className="portfolio-browser reveal" aria-label={t.portfolioLabel}>
          <header className="portfolio-browser-head">
            <div><span>{t.portfolioLabel}</span><h3>{t.portfolioTitle}</h3></div>
            <p>{t.portfolioNote}</p>
          </header>
          <div className="portfolio-index">
            {t.portfolioCategories.map(([title, code], index) => {
              const isOpen = openPortfolio.includes(index);
              const rowId = index === 2 ? 'logo-design' : `portfolio-category-${index + 1}`;
              const triggerId = `${rowId}-trigger`;
              const panelId = `${rowId}-panel`;
              const samples = index === 7 ? narrationSamples : index === 8 ? onCameraSamples : [];
              const designs = index === 2 ? designProjects.slice(0, 4)
                : index === 3 ? [designProjects[1], designProjects[2]]
                : index === 4 ? designProjects.slice(4) : index === 5 ? packageProjects : index === 6 ? bannerProjects : [];

              return (
                <div className="portfolio-accordion-item" id={rowId} key={code}>
                  <h4 className="portfolio-accordion-heading">
                    <button
                      id={triggerId}
                      type="button"
                      className={`portfolio-toggle${isOpen ? ' is-active' : ''}`}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenPortfolio(open => open.includes(index)
                        ? open.filter(item => item !== index)
                        : [...open, index])}
                    >
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <span><strong>{title}</strong><small>{code}</small></span>
                      <span className="portfolio-toggle-icon" aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                  </h4>
                  <div className="portfolio-accordion-panel" id={panelId} aria-labelledby={triggerId} hidden={!isOpen}>
                    {isOpen && index === 7 && (
                      <div className="portfolio-audio-grid">
                        {originalNarrations.map((track, i) => {
                          const name = isFa ? `نمونهٔ صوتی ${i + 1}` : `Voice-over sample ${i + 1}`;
                          return (
                            <figure className="portfolio-design-card portfolio-audio-card" key={track.src}>
                              <figcaption>
                                <h5>{name}</h5>
                                <p>{isFa ? 'نریشن: علیرضا اورعی' : 'Voice-over by Alireza Oraee'} <span dir="ltr">· {track.duration}</span></p>
                              </figcaption>
                              <audio src={track.src} controls preload="none" data-portfolio-media aria-label={name}
                                onPlay={event => pauseOtherPortfolioMedia(event.currentTarget)} />
                            </figure>
                          );
                        })}
                      </div>
                    )}
                    {isOpen && index === 8 && (
                      <a className="performance-jump" href="#athlete">{isFa ? 'تماشای ویدیوها در اسلایدر پایین' : 'Watch the videos in the slider below'} ↓</a>
                    )}
                    {isOpen && (index === 0 || index === 1) && (
                      <div className="portfolio-video-grid">
                        {productionClips.map(clip => (
                          <figure className="portfolio-design-card portfolio-video-card" key={clip.src}>
                            <figcaption>
                              <h5>{isFa ? clip.fa : clip.en}</h5>
                              <p>{isFa ? 'تصویربرداری و تدوین: علیرضا اورعی' : 'Filmed and edited by Alireza Oraee'}</p>
                            </figcaption>
                            <video src={clip.src} poster={clip.poster} controls playsInline preload="none" data-portfolio-media
                              aria-label={isFa ? clip.fa : clip.en} onPlay={event => pauseOtherPortfolioMedia(event.currentTarget)} />
                          </figure>
                        ))}
                      </div>
                    )}
                    {isOpen && index === 11 && (
                      <ul className="portfolio-sample-list">
                        <li><a href={musicChannelUrl} target="_blank" rel="noopener noreferrer">
                          <strong>{isFa ? 'بیت‌های JVVY در یوتیوب' : 'JVVY Beats on YouTube'}</strong>
                          <span dir="ltr">@itsjvvy ↗</span>
                        </a></li>
                      </ul>
                    )}
                    {isOpen && index !== 0 && index !== 1 && index !== 11 && (designs.length > 0 ? (
                      <div className="portfolio-design-grid">
                        {designs.map((project) => (
                          <article className="portfolio-design-card" key={project.en}>
                            <h5>{isFa ? project.fa : project.en}</h5>
                            <p>{isFa ? project.typeFa : project.typeEn}</p>
                            <div className="portfolio-design-images">
                              {project.images.map((item) => {
                                const label = isFa ? item.fa : item.en;
                                return (
                                  <button type="button" className="portfolio-design-open" key={item.src} onClick={() => {
                                    setDesignImage({ src: item.src, label });
                                    designDialog.current?.showModal();
                                  }} aria-label={isFa ? `نمایش تصویر کامل: ${label}` : `View full image: ${label}`}>
                                    <img src={item.src} alt={label} loading="lazy" decoding="async" />
                                    <span>{label} ↗</span>
                                  </button>
                                );
                              })}
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : samples.length > 0 ? (
                      <ol className="portfolio-sample-list">
                        {samples.map((url, sampleIndex) => (
                          <li key={url}>
                            <a href={url} target="_blank" rel="noopener noreferrer">
                              <strong>{t.sampleLabel} {String(sampleIndex + 1).padStart(2, '0')}</strong>
                              <span>{t.samplePlatform}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    ) : <p className="portfolio-empty-note">{t.portfolioReady}</p>)}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        <dialog ref={designDialog} className="portfolio-design-dialog"
          aria-label={designImage?.label || (isFa ? 'تصویر نمونه‌کار' : 'Portfolio image')}
          onClose={() => setDesignImage(null)}
          onClick={(event) => {
            if (event.target === event.currentTarget) event.currentTarget.close();
          }}>
          <div className="portfolio-design-dialog-inner">
            <button type="button" onClick={() => designDialog.current?.close()} aria-label={isFa ? 'بستن تصویر' : 'Close image'}>×</button>
            {designImage && <img src={designImage.src} alt={designImage.label} />}
          </div>
        </dialog>
        <div className="project-grid">
          {t.projects.map(([number, title, client, body, tags]) => (
            <article className="project-card reveal" key={number}>
              <div className="project-top"><span>{number}</span><i>↗</i></div>
              <p>{client}</p><h3>{title}</h3><p className="project-body">{body}</p>
              <div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="athlete-scroll" id="athlete">
        <div className="athlete-sticky">
          <div className="athlete-copy">
            <p className="section-kicker">{t.athleteKicker}</p>
            <h2>{t.athleteTitle}</h2>
            <p>{t.athleteBody}</p>
          </div>
          <div className="athlete-track">
            {performanceClips.map((clip, index) => (
              <figure className="athlete-clip" key={clip.src}>
                <video src={clip.src} poster={clip.poster} controls playsInline preload="none" data-portfolio-media
                  aria-label={isFa ? clip.fa : clip.en} onPlay={event => pauseOtherPortfolioMedia(event.currentTarget)} />
                <figcaption><span>0{index + 1}</span>{isFa ? clip.fa : clip.en}</figcaption>
              </figure>
            ))}
            {athleteImages.map((src, index) => (
              <figure key={src}><img src={src} alt={t.athleteLabels[index]} /><figcaption><span>0{index + performanceClips.length + 1}</span>{t.athleteLabels[index]}</figcaption></figure>
            ))}
          </div>
        </div>
      </section>

      <section className="skills section" id="skills">
        <div className="skills-heading">
          <p className="section-kicker reveal">{t.skillsKicker}</p>
          <h2 className="section-title reveal">{t.skillsTitle}</h2>
        </div>
        <div className="skill-groups">
          {t.skillGroups.map(([group, skills], index) => (
            <article className="skill-group reveal" key={group}>
              <div><span>0{index + 1}</span><h3>{group}</h3></div>
              <ul>{skills.map((skill) => <li key={skill}>{skill}<i>↗</i></li>)}</ul>
            </article>
          ))}
        </div>
        <p className="tool-ribbon reveal">{t.tools}</p>
      </section>

      <section className="ai-sound section">
        <div className="ai-visual reveal" aria-hidden="true">
          <div className="orbital orb-a" /><div className="orbital orb-b" />
          <div className="equalizer">{Array.from({ length: 34 }).map((_, index) => <i key={index} style={{ '--bar': (index % 9) + 2 } as React.CSSProperties} />)}</div>
          <span>55.0 Hz</span><strong>AI × SOUND</strong>
        </div>
        <div className="ai-copy">
          <p className="section-kicker reveal">{t.aiKicker}</p>
          <h2 className="section-title reveal">{t.aiTitle}</h2>
          <p className="body-copy reveal">{t.aiBody}</p>
          <button type="button" className="play-ambient reveal" onClick={toggleSound}><span>{soundOn ? 'II' : '▶'}</span>{soundOn ? t.soundOn : t.soundOff}</button>
        </div>
      </section>

      <section className="contact section" id="contact">
        <div className="contact-photo reveal"><img className="parallax-image" src={assetPath('/images/ali-athlete-portrait.jpg')} alt={isFa ? 'پرتره ورزشی علیرضا' : 'Athletic portrait of Ali'} /></div>
        <div className="contact-copy">
          <p className="section-kicker reveal">{t.contactKicker}</p>
          <h2 className="section-title reveal">{t.contactTitle}</h2>
          <p className="body-copy reveal">{t.contactBody}</p>
          <p className="links-note reveal">{t.linksNote}</p>
          <div className="network-list reveal">
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer"><i>01</i>LINKEDIN<b aria-hidden="true">↗</b></a>
          </div>
        </div>
      </section>

      <footer>
        <a className="monogram" href="#top">AO<span>®</span></a>
        <p>{t.footer}</p><span>© 2026</span>
      </footer>
    </main>
  );
}
