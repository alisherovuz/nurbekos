// alisherov.com: the one source of truth. The home page (EN + UZ), the /for/<program> pages,
// the press kit and the CV at /resume all read from this file. Edit here and redeploy.
// Every number carries receipts: links a stranger can open to check it.

export type Lang = 'en' | 'uz';
export type T = {en: string; uz: string};
const t = (en: string, uz: string): T => ({en, uz});
export const tr = (x: T, lang: Lang) => x[lang];

const TG = (id: number) => `https://t.me/uzalisherov/${id}`;
const M = '/media';

export type Receipt = {label: T; href: string};

export const person = {
  name: 'Nurbek Alisherov',
  email: 'uzalisherov@gmail.com',
  site: 'alisherov.com',
  telegram: 'https://t.me/uzalisherov',
  telegramHandle: '@uzalisherov',
  linkedin: 'https://www.linkedin.com/in/uzalisherov/',
  photo: '/profile/nurbek-alisherov.jpg',
  city: t('Tashkent, Uzbekistan', 'Toshkent, O‘zbekiston'),
  role: t('Founder · AI & entrepreneurship at British Management University', 'Asoschi · British Management University, AI va tadbirkorlik'),
};

export const ui = {
  navWork: t('Work', 'Loyihalar'),
  navCollection: t('Everything', 'Hammasi'),
  navMoments: t('Moments', 'Lahzalar'),
  navSpeaking: t('Speaking', 'Chiqishlar'),
  navTalk: t('Let’s talk', 'Gaplashamiz'),
  cv: t('CV', 'CV'),
  heroA: t('It started with one missing wire.', 'Hammasi bitta uzilgan simdan boshlangan.'),
  heroB: t('Now millions use what I build.', 'Endi men qurgan narsalardan millionlab odam foydalanadi.'),
  heroSee: t('See the work', 'Loyihalarni ko‘rish'),
  heroFollow: t('follow the wire', 'simga ergashing'),
  introTitle: t('Hi, I’m Nurbek.', 'Salom, men Nurbek.'),
  introLead: t(
    'I build products people find on their own. Archa reached 6 million players in 10 days without a single so‘m spent on ads. EduGrants grew from one Telegram channel to 300,000+ students. I’m 18, from Namangan, and I study at British Management University in Tashkent.',
    'Odamlar o‘zi topib keladigan mahsulotlar quraman. Archa’ni reklamaga bir so‘m ham sarflamasdan 10 kunda 6 million kishi o‘ynadi. EduGrants bitta Telegram kanaldan 300 000+ talabaga yetdi. 18 yoshdaman, Namangandanman, Toshkentdagi British Management University’da o‘qiyman.'),
  storyOpen: t('Read how it started', 'Qanday boshlanganini o‘qish'),
  storyClose: t('Close the story', 'Hikoyani yopish'),
  storyTitle: t('How it started', 'Qanday boshlangan'),
  storySub: t('Four moments, in my own words.', 'To‘rt lahza, o‘z so‘zlarim bilan.'),
  introCaption: t('On stage. I talk a lot about shipping small things fast.', 'Sahnada. Kichik narsalarni tez chiqarish haqida ko‘p gapiraman.'),
  workTitle: t('Things I built', 'Men qurgan narsalar'),
  workSub: t('Every number links to its proof. Click one.', 'Har bir raqam o‘z isbotiga olib boradi. Bosib ko‘ring.'),
  visit: t('Open', 'Ochish'),
  proof: t('Proof', 'Isbot'),
  collectionTitle: t('Everything else', 'Qolgan hammasi'),
  collectionSub: t('Every project, team and award, newest first.', 'Barcha loyihalar, jamoalar va mukofotlar, eng yangisi birinchi.'),
  filters: {
    all: t('All', 'Hammasi'),
    started: t('Started', 'Asos solganlarim'),
    teams: t('Teams', 'Jamoalar'),
    community: t('Community', 'Hamjamiyat'),
    awards: t('Awards', 'Mukofotlar'),
  },
  photos: t('Photos', 'Rasmlar'),
  momentsTitle: t('Moments', 'Lahzalar'),
  momentsSub: t('Real photos. No stock, no AI.', 'Haqiqiy rasmlar. Stok ham, AI ham emas.'),
  speakingTitle: t('Speaking', 'Chiqishlar'),
  speakingSub: t('Schools, camps, hackathons and conferences. Happy to come to yours.', 'Maktablar, lagerlar, xakatonlar va konferensiyalar. Sizning tadbiringizga ham bajonidil kelaman.'),
  topicsTitle: t('What I talk about', 'Nimalar haqida gapiraman'),
  pressTitle: t('Press kit', 'Press-kit'),
  pressText: t('Bios in English and Uzbek, photos, logos and a fact sheet where every number has a source.', 'Ingliz va o‘zbek tilidagi bio, rasmlar, logotiplar va har bir raqami manbali faktlar varag‘i.'),
  pressOpen: t('Open the press kit', 'Press-kitni ochish'),
  askTitle: t('Ask me anything.', 'Istalgan narsani so‘rang.'),
  askSub: t('Tap a question for a quick answer, or write your own. It lands in my Telegram, and I answer myself.', 'Tezkor javob uchun savolni bosing yoki o‘zingiz yozing. Xabar to‘g‘ri Telegramimga keladi, o‘zim javob beraman.'),
  askPlaceholder: t('Type your question or idea…', 'Savolingiz yoki g‘oyangizni yozing…'),
  askName: t('Your name', 'Ismingiz'),
  askContact: t('Email or Telegram', 'Email yoki Telegram'),
  askSend: t('Send', 'Yuborish'),
  askSending: t('Sending…', 'Yuborilmoqda…'),
  askSent: t('Got it. It’s in my Telegram already, I’ll reply soon.', 'Qabul qilindi. Xabar Telegramimda, tez orada javob beraman.'),
  askError: t('Could not send. Check your connection, or write me on Telegram.', 'Yuborilmadi. Internetni tekshiring yoki Telegramda yozing.'),
  orWrite: t('or write me directly', 'yoki to‘g‘ridan-to‘g‘ri yozing'),
  backTop: t('Back to the wire', 'Simga qaytish'),
  footer: t('Built by me, in Tashkent.', 'O‘zim qurdim, Toshkentda.'),
};

// The origin story, in his words. Shown in the intro when opened.
// img/caption are kept for later; the story carousel does not show pictures yet.
export type Chapter = {label: T; mark: T; text: T; img: string; caption: T; painted?: boolean};
export const story: Chapter[] = [
  {label: t('The missing wire', 'Uzilgan sim'), mark: t('every small thing matters', 'har bir mayda narsa muhim'), img: `${M}/site/story-dvd.webp`, caption: t('Our DVD player. One loose wire.', 'Bizning DVD pleyer. Bitta bo‘shagan sim.'), painted: true, text: t(
    'As a kid I took everything apart. A radio. A printer. An old computer. One day, our DVD player. When I put it back together, nothing happened. One tiny wire was loose. I fixed it, the red light came on, and I got it: every small thing matters. My parents thought I was wasting my time. I was learning.',
    'Bolaligimda hamma narsani ochib ko‘rardim. Radio. Printer. Eski kompyuter. Bir kuni DVD pleyerimizni. Qayta yig‘ganimda hech narsa bo‘lmadi. Bitta kichkina sim chiqib qolgan ekan. Uni tuzatdim, qizil chiroq yondi va tushundim: har bir mayda narsa muhim. Ota-onam vaqtimni behuda sarflayapman deb o‘ylashardi. Men esa o‘rganayotgan edim.')},
  {label: t('Age 6', '6 yosh'), mark: t('I honestly thought “code” meant cheat codes', '“kod” deganda chit-kodlarni tushunardim'), img: `${M}/site/story-crt.webp`, caption: t('Windows XP, on a screen like this.', 'Windows XP, shunday ekranda.'), painted: true, text: t(
    'My dad gave me my first computer. Windows XP. My friends came over to play GTA, and for a long time I honestly thought “code” meant cheat codes. Soon I was the one teachers and neighbours in our village called when something didn’t work. Then YouTube taught me “Hello World”, and I never really stopped.',
    'Dadam menga birinchi kompyuterimni sovg‘a qildi. Windows XP. Do‘stlarim GTA o‘ynagani kelishardi, men esa uzoq vaqt “kod” deganda chit-kodlarni tushunardim. Ko‘p o‘tmay qishlog‘imizda biror narsa ishlamay qolsa, o‘qituvchilar va qo‘shnilar menga qo‘ng‘iroq qiladigan bo‘ldi. Keyin YouTube menga “Hello World”ni o‘rgatdi va shundan beri to‘xtamadim.')},
  {label: t('“You need experience”', '“Tajriba kerak”'), mark: t('So we built the thing we needed', 'o‘zimizga kerak narsani o‘zimiz qurdik'), img: `${M}/projects/lumora/02-competition-session.webp`, caption: t('Lumora: students solving a real company case.', 'Lumora: talabalar haqiqiy kompaniya keysini yechmoqda.'), text: t(
    'My friends and I looked everywhere for internships and heard the same answer every time. So we built the thing we needed: Lumora, where students solve real company cases. Before that, a Telegram channel sharing scholarships in Uzbek, which slowly became EduGrants. At one camp, a quiet ninth-grader couldn’t read basic Python on day one. A week later, he proudly showed me his first project. That’s why I do all this.',
    'Do‘stlarim bilan hamma joydan amaliyot qidirdik va har safar bir xil javob eshitdik. Shunda o‘zimizga kerak narsani o‘zimiz qurdik: talabalar haqiqiy kompaniya keyslarini yechadigan Lumora. Undan oldin grantlar haqida o‘zbek tilida yozadigan Telegram kanal ochgandim, u asta-sekin EduGrants’ga aylandi. Bir lagerda 9-sinfdagi kamgap bola birinchi kuni oddiy Python kodini o‘qiy olmasdi. Bir haftadan keyin u menga birinchi loyihasini faxr bilan ko‘rsatdi. Shuning uchun bularning barchasini qilaman.')},
  {label: t('Now', 'Hozir'), mark: t('build stuff that fixes real problems at home', 'o‘z yurtidagi haqiqiy muammolarni hal qiladigan narsalar qursin'), img: `${M}/experiences-and-events/team-photos/02-team-work-session.webp`, caption: t('The garage. Not a real garage.', 'Garaj. Haqiqiy garaj emas.'), text: t(
    'I study at British Management University and build with my team from a garage. Not a real garage: a house in a regular mahalla, with a little shop inside where there’s no seller. You pay by card and take what you need. Next I want students here to actually meet mentors, investors and founders from abroad, and build stuff that fixes real problems at home.',
    'British Management University’da o‘qiyman va jamoam bilan garajda ishlaymiz. Haqiqiy garaj emas: oddiy mahalladagi uy, ichida sotuvchisi yo‘q kichik do‘kon bor. Kartaga pul o‘tkazasiz va keragini olasiz. Keyingi maqsadim: bu yerdagi talabalar chet eldagi mentorlar, investorlar va asoschilar bilan haqiqatan uchrashsin va o‘z yurtidagi haqiqiy muammolarni hal qiladigan narsalar qursin.')},
];

export type Featured = {
  id: string; name: string; url: string; shot: string; role: T; when: string;
  number: string; numberLabel: T; line: T; receipts: Receipt[];
};

export const featured: Featured[] = [
  {
    id: 'archa', name: 'Archa', url: 'https://www.archa.site', shot: `${M}/site/shot-archa.webp`,
    role: t('Creator', 'Muallif'), when: 'Nov – Dec 2026',
    number: '6M+', numberLabel: t('people played it in 10 days. 0 so‘m on ads.', 'kishi 10 kunda o‘ynadi. Reklamaga 0 so‘m.'),
    line: t(
      'A New Year game: friends guess your answers, and whoever knows you best sits at the top of your tree. The server fell over tens of times on the first night. I kept it alive, then sold it after 10 days for $10,000.',
      'Yangi yil o‘yini: do‘stlaring savollaringga javob topadi, seni eng yaxshi biladigan archangning tepasiga chiqadi. Birinchi kechasi server o‘nlab marta qulab tushdi. Uni tirik saqladim va 10 kundan keyin $10 000 ga sotdim.'),
    receipts: [
      {label: t('Live counter on archa.site', 'archa.site’dagi jonli hisoblagich'), href: 'https://www.archa.site'},
      {label: t('6M players and the $10K sale', '6M o‘yinchi va $10K ga sotilgani'), href: TG(3241)},
      {label: t('2.5M in the first 5 days', 'Dastlabki 5 kunda 2,5M'), href: TG(3223)},
    ],
  },
  {
    id: 'edugrants', name: 'EduGrants', url: 'https://edugrants.uz', shot: `${M}/site/shot-edugrants.webp`,
    role: t('Founder & CEO', 'Asoschi va CEO'), when: '2023 – now',
    number: '300K+', numberLabel: t('students reached across Central Asia.', 'talabaga Markaziy Osiyo bo‘ylab yetib borgan.'),
    line: t(
      'Verified scholarships, explained in Uzbek, every day. It started in 2023 as one Telegram channel. It won a 100M so‘m government grant and pays for itself through partnerships.',
      'Tasdiqlangan grantlar, har kuni, o‘zbek tilida. 2023-yilda bitta Telegram kanal sifatida boshlangan. 100 million so‘mlik davlat grantini yutgan va hamkorliklar orqali o‘zini o‘zi qoplaydi.'),
    receipts: [
      // TODO(Nurbek): add the post that shows 300K+ (edugrants.uz itself says 20,000+ users).
      {label: t('The 100M so‘m grant', '100 million so‘mlik grant'), href: TG(3068)},
      {label: t('The team, at top-100 universities', 'Jamoa: top-100 universitetlarda'), href: 'https://t.me/edugrandsuz/3690'},
    ],
  },
  {
    id: 'empira', name: 'Empira', url: 'https://empira.uz', shot: `${M}/site/shot-empira.webp`,
    role: t('Co-founder & CEO', 'Hammuassis va CEO'), when: '2026 – now',
    number: '30', numberLabel: t('teachers pay for it.', 'o‘qituvchi pul to‘lab foydalanadi.'),
    line: t(
      'Scan any textbook page and it becomes a 3D lab, with an AI tutor that speaks Uzbek. We built it in 72 hours and took 1st place in EdTech at the National AI Hackathon. Now we’re residents at Startup Garage.',
      'Darslikning istalgan sahifasini skanerlang, u AI repetitor o‘zbekcha gapiradigan 3D laboratoriyaga aylanadi. 72 soatda qurib, Milliy AI xakatonida EdTech yo‘nalishida 1-o‘rinni oldik. Hozir Startup Garage rezidentlarimiz.'),
    receipts: [
      {label: t('1st place, built in 72 hours', '1-o‘rin, 72 soatda qurilgan'), href: TG(3133)},
      {label: t('Startup Garage residency', 'Startup Garage rezidentligi'), href: TG(3171)},
      {label: t('First teachers paying', 'Ilk to‘lovchi o‘qituvchilar'), href: TG(3204)},
    ],
  },
  {
    id: 'mentorgo', name: 'MentorGo', url: 'https://mentorgo.uz', shot: `${M}/site/shot-mentorgo.webp`,
    role: t('Co-founder & CTO', 'Hammuassis va CTO'), when: '2024 – now',
    number: '3,000+', numberLabel: t('students, 57 mentors who studied abroad.', 'talaba, chet elda o‘qigan 57 mentor.'),
    line: t(
      'Students book calls with people who already won scholarships abroad. Students who used it have won $1M+ in scholarships. 1st of 25 projects at IT Park’s Startup Day.',
      'Talabalar chet elda grant yutgan mentorlar bilan suhbat band qiladi. Undan foydalangan talabalar jami $1M+ grant yutgan. IT Park Startup Day’da 25 loyiha ichida 1-o‘rin.'),
    receipts: [
      {label: t('57 mentors, 2 years in', '57 mentor, 2 yil'), href: TG(3207)},
      {label: t('mentorgo.uz', 'mentorgo.uz'), href: 'https://mentorgo.uz'},
    ],
  },
];

export type Kind = 'started' | 'teams' | 'community' | 'awards';
export type Item = {year: number; when: string; name: string; kind: Kind; note: T; ring?: T; href?: string; photos?: string[]};

const P = (dir: string, files: string[]) => files.map(f => `${M}/${dir}/${f}.webp`);

export const collection: Item[] = [
  {year: 2026.95, when: '2026', name: 'President Tech Award', kind: 'awards', ring: t('3rd · $50K', '3-o‘rin · $50K'), note: t('Uzbekistan’s national tech startup award', 'O‘zbekistonning milliy texnologik startap mukofoti'), href: TG(3240)},
  {year: 2026.94, when: '2026', name: 'Archa', kind: 'started', note: t('New Year game. 6M+ players, sold for $10K', 'Yangi yil o‘yini. 6M+ o‘yinchi, $10K ga sotildi'), href: 'https://www.archa.site'},
  {year: 2026.93, when: '2026', name: 'Hackathon in Namangan', kind: 'awards', ring: t('Won', 'G‘olib'), note: t('Same week as the award and the Archa sale', 'Mukofot va Archa sotilgan hafta'), href: TG(3241)},
  {year: 2026.9, when: '2026', name: 'INNO Technopark', kind: 'teams', note: t('Youth initiatives: hackathon → incubation → an office', 'Yoshlar tashabbuslari: xakaton → inkubatsiya → ofis')},
  {year: 2026.89, when: '2026', name: 'BMU AI Club', kind: 'community', note: t('Co-founder. Weekly meetups where students build with AI', 'Hammuassis. Talabalar AI bilan narsa quradigan haftalik uchrashuvlar'), href: 'https://t.me/bmuaiclub'},
  {year: 2026.8, when: '2026', name: 'Empira', kind: 'started', note: t('AI 3D lab for schools. Startup Garage resident', 'Maktablar uchun AI 3D laboratoriya. Startup Garage rezidenti'), href: 'https://empira.uz'},
  {year: 2026.79, when: '2026', name: 'National AI Hackathon', kind: 'awards', ring: t('1st in EdTech', 'EdTech’da 1-o‘rin'), note: t('150+ participants, 72 hours', '150+ ishtirokchi, 72 soat'), href: TG(3133), photos: P('achievements/national-ai-hackathon', ['01-winners-photo', '02-team-selfie'])},
  {year: 2026.6, when: '2026', name: 'Atlon.uz', kind: 'teams', note: t('CTO. 500+ participants in 12 cities', 'CTO. 12 shaharda 500+ ishtirokchi'), href: 'https://atlon.uz'},
  {year: 2026.5, when: '2026', name: '100M so‘m government grant', kind: 'awards', ring: t('100M so‘m', '100 mln so‘m'), note: t('For EduGrants, from the Specialized Schools Agency', 'EduGrants uchun, Ixtisoslashtirilgan ta’lim muassasalari agentligidan'), href: TG(3068), photos: P('achievements/100m-uzs-grant', ['01-grant-award', '02-team-photo'])},
  {year: 2026.4, when: '2026', name: 'Mirzo Ulug‘bek Vorislari', kind: 'awards', ring: t('Republic winner', 'Respublika g‘olibi'), note: t('Top 35 of 48,000+ applicants', '48 000+ ishtirokchidan top 35'), photos: P('achievements/mirzo-ulugbek-vorislari', ['01-award-portrait', '02-team-award-photo'])},
  {year: 2026.2, when: '2026', name: 'Startup Ambassadors', kind: 'teams', note: t('Project Manager of a national youth startup network. Named Best Employee', 'Milliy yoshlar startap tarmog‘ida loyiha menejeri. Eng yaxshi xodim'), href: 'https://www.startupambassadors.uz'},
  {year: 2026.1, when: '2026', name: 'StartUpper', kind: 'community', note: t('Founder community and Telegram bot, with the Start 7 marathon', 'Asoschilar hamjamiyati va Telegram bot, Start 7 marafoni bilan')},
  {year: 2025.8, when: '2025', name: 'Lumora', kind: 'started', note: t('National IT case competitions: 15 events, 1,000+ students', 'Milliy IT keys musobaqalari: 15 tadbir, 1 000+ talaba'), photos: P('projects/lumora', ['04-closing-stage', '03-participants-group', '02-competition-session'])},
  {year: 2025.6, when: '2025', name: 'IT Park Startup Day', kind: 'awards', ring: t('1st of 25', '25 tadan 1-o‘rin'), note: t('With MentorGo', 'MentorGo bilan'), photos: P('achievements/startup-day', ['02-award-photo', '01-event-photo'])},
  {year: 2025.5, when: '2025', name: 'LaunchX', kind: 'awards', ring: t('99% scholarship', '99% grant'), note: t('Entrepreneurship programme, under 10% acceptance', 'Tadbirkorlik dasturi, qabul 10% dan kam')},
  {year: 2025.4, when: '2025', name: 'NYU Abu Dhabi', kind: 'awards', ring: t('Selected', 'Tanlandi'), note: t('Summer pre-college programme', 'Yozgi pre-college dasturi')},
  {year: 2024.9, when: '2024', name: 'MentorGo', kind: 'started', note: t('Study-abroad mentors. 3,000+ students', 'Chet elda o‘qish mentorlari. 3 000+ talaba'), href: 'https://mentorgo.uz'},
  {year: 2024.6, when: '2024', name: 'New Uzbekistan University', kind: 'teams', note: t('Built DavomatAI, a face-recognition attendance system', 'Yuzni taniydigan DavomatAI davomat tizimini qurdim')},
  {year: 2024.5, when: '2024', name: 'Business Championship', kind: 'awards', ring: t('1st place', '1-o‘rin'), note: t('National, with Target International School', 'Milliy, Target International School bilan')},
  {year: 2024.2, when: '2024 – now', name: 'Digital Generation Uzbekistan', kind: 'community', note: t('AI mentor at 4 national camps, 350+ students', '4 ta milliy lagerda AI mentor, 350+ o‘quvchi'), href: 'https://digitalgeneration.uz', photos: P('experiences-and-events/digital-generation-uzbekistan', ['07-building-at-camp', '04-mentor-session', '06-classroom-session'])},
  {year: 2023.9, when: '2023 – 2026', name: 'Hackathons', kind: 'awards', ring: t('10+ wins', '10+ g‘alaba'), note: t('National and university hackathons', 'Milliy va universitet xakatonlari'), photos: P('experiences-and-events/hackathons', ['02-prize-photo', '03-building-session', '04-event-team-photo'])},
  {year: 2023.6, when: '2023', name: 'EduGrants', kind: 'started', note: t('Scholarship platform. 300,000+ students', 'Grantlar platformasi. 300 000+ talaba'), href: 'https://edugrants.uz'},
  {year: 2023.5, when: '2023', name: 'Top 100 Students of Uzbekistan', kind: 'awards', ring: t('Top 100', 'Top 100'), note: t('Ministry of Education, from 20,000', 'Xalq ta’limi vazirligi, 20 000 tadan'), photos: P('achievements/top-100-students-uzbekistan', ['02-award-ceremony', '01-national-group-photo'])},
  {year: 2023.3, when: '2023', name: 'Kelajak Yoshlari', kind: 'awards', ring: t('Full scholarship', 'To‘liq grant'), note: t('From 1,500+ applicants', '1 500+ nomzoddan')},
];

// The picture next to each item in "Everything else": its real logo, or a drawn icon.
export type Icon = 'trophy' | 'bolt' | 'coin' | 'cap' | 'star' | 'medal' | 'rocket' | 'chat';
export const itemArt: Record<string, {logo: string} | {icon: Icon}> = {
  'President Tech Award': {icon: 'trophy'},
  'Archa': {logo: `${M}/site/archa.svg`},
  'Hackathon in Namangan': {icon: 'bolt'},
  'INNO Technopark': {logo: `${M}/site/inno.png`},
  'BMU AI Club': {logo: `${M}/site/bmu.png`},
  'Empira': {logo: `${M}/site/empira.png`},
  'National AI Hackathon': {icon: 'bolt'},
  'Atlon.uz': {logo: `${M}/site/atlon.png`},
  '100M so‘m government grant': {icon: 'coin'},
  'Mirzo Ulug‘bek Vorislari': {icon: 'medal'},
  'Startup Ambassadors': {logo: `${M}/site/startup-ambassadors.png`},
  'StartUpper': {icon: 'chat'},
  'Lumora': {logo: `${M}/site/lumora.png`},
  'IT Park Startup Day': {icon: 'trophy'},
  'LaunchX': {icon: 'rocket'},
  'NYU Abu Dhabi': {icon: 'cap'},
  'MentorGo': {logo: `${M}/site/mentorgo.png`},
  'New Uzbekistan University': {logo: `${M}/site/newuu.png`},
  'Business Championship': {icon: 'trophy'},
  'Digital Generation Uzbekistan': {logo: `${M}/site/digital-generation.png`},
  'Hackathons': {icon: 'bolt'},
  'EduGrants': {logo: `${M}/site/edugrants.png`},
  'Top 100 Students of Uzbekistan': {icon: 'star'},
  'Kelajak Yoshlari': {icon: 'cap'},
};

export type Moment = {src: string; caption: T; tall?: boolean};

export const moments: Moment[] = [
  {src: `${M}/achievements/100m-uzs-grant/01-grant-award.webp`, caption: t('100,000,000 so‘m for EduGrants.', 'EduGrants uchun 100 000 000 so‘m.')},
  {src: `${M}/achievements/startup-day/02-award-photo.webp`, caption: t('1st of 25 at IT Park Startup Day.', 'IT Park Startup Day: 25 tadan 1-o‘rin.')},
  {src: `${M}/experiences-and-events/school-events/02-from-idea-to-architecture-talk.webp`, caption: t('“Is your idea good?” Talking to students.', '“G‘oyangiz yaxshimi?” O‘quvchilar bilan.'), tall: true},
  {src: `${M}/achievements/national-ai-hackathon/01-winners-photo.webp`, caption: t('National AI Hackathon. Empira won EdTech.', 'Milliy AI xakatoni. Empira EdTech’da g‘olib.')},
  {src: `${M}/achievements/mirzo-ulugbek-vorislari/01-award-portrait.webp`, caption: t('Mirzo Ulug‘bek Vorislari, republic stage.', 'Mirzo Ulug‘bek Vorislari, respublika bosqichi.'), tall: true},
  {src: `${M}/experiences-and-events/digital-generation-uzbekistan/07-building-at-camp.webp`, caption: t('Building at a Digital Generation camp.', 'Digital Generation lagerida.')},
  {src: `${M}/experiences-and-events/team-photos/01-team-outdoors.webp`, caption: t('The team.', 'Jamoa.')},
  {src: `${M}/experiences-and-events/conferences-workshops-and-speaking/07-speaking-on-stage.webp`, caption: t('On stage.', 'Sahnada.'), tall: true},
  {src: `${M}/projects/lumora/04-closing-stage.webp`, caption: t('Lumora finals. 1,000+ students over the year.', 'Lumora finali. Bir yilda 1 000+ talaba.')},
  {src: `${M}/experiences-and-events/hackathons/02-prize-photo.webp`, caption: t('Another hackathon, another cheque.', 'Yana bir xakaton, yana bir sertifikat.'), tall: true},
];

export const talks: {name: T; where: T; when: string; img?: string; logo?: string}[] = [
  {name: t('From Idea to Architecture: is your idea good?', 'G‘oyadan arxitekturagacha: g‘oyangiz yaxshimi?'), where: t('NIS AI School, Namangan', 'NIS AI School, Namangan'), when: '2026', img: `${M}/experiences-and-events/school-events/02-from-idea-to-architecture-talk.webp`},
  {name: t('AI and no-code for students', 'O‘quvchilar uchun AI va no-code'), where: t('Digital Generation Uzbekistan · 4 national camps, 350+ students', 'Digital Generation Uzbekistan · 4 milliy lager, 350+ o‘quvchi'), when: '2024 – now', img: `${M}/experiences-and-events/digital-generation-uzbekistan/06-classroom-session.webp`},
  {name: t('Weekly build sessions', 'Haftalik qurish mashg‘ulotlari'), where: t('BMU AI Club, Tashkent', 'BMU AI Club, Toshkent'), when: '2026', logo: `${M}/site/bmu.png`},
  {name: t('EduCast: 20+ interviews with scholarship winners', 'EduCast: grant g‘oliblari bilan 20+ suhbat'), where: t('EduGrants', 'EduGrants'), when: '2023 – now', logo: `${M}/site/edugrants.png`},
];

export const speakingTopics: T[] = [
  t('Getting to millions of users with a 0 so‘m ad budget', '0 so‘m reklama byudjeti bilan millionlab foydalanuvchiga yetish'),
  t('AI agents that let a team of 4 work like 40', '4 kishilik jamoani 40 kishidek ishlatadigan AI agentlar'),
  t('Building from Uzbekistan instead of leaving it', 'O‘zbekistondan ketmasdan, shu yerda qurish'),
  t('Hackathons: how to ship something real in 72 hours', 'Xakatonlar: 72 soatda haqiqiy narsa chiqarish'),
];

export type QA = {q: T; a: T; links?: {label: T; href: string}[]};

export const asks: QA[] = [
  {q: t('What are you working on now?', 'Hozir nima ustida ishlayapsiz?'), a: t(
    'Empira, with my team at Startup Garage: teachers already pay for it, and we pitched it to 10 angels and funds in November. I still run EduGrants, co-run the BMU AI Club, and study AI and entrepreneurship at British Management University.',
    'Empira, Startup Garage’da jamoam bilan: o‘qituvchilar allaqachon pul to‘lab foydalanyapti, noyabrda uni 10 ta investor va fondga taqdim qildik. EduGrants’ni ham boshqaraman, BMU AI Club’ni yuritaman va British Management University’da AI va tadbirkorlikni o‘qiyman.'),
    links: [{label: t('Empira', 'Empira'), href: 'https://empira.uz'}, {label: t('Pitch day post', 'Pitch haqida post'), href: TG(3204)}]},
  {q: t('How did Archa reach 6M with no ads?', 'Archa reklamasiz qanday qilib 6M ga yetdi?'), a: t(
    'The game only works if your friends play it, so every player brings friends. Answer 10 questions about yourself, share your tree, friends guess, and the best guesser sits on top. More than 3 million players came from Instagram stories alone. I spent 0 so‘m on ads and most of the first night restarting the server.',
    'O‘yin faqat do‘stlaring o‘ynasa ishlaydi, shuning uchun har bir o‘yinchi do‘stlarini olib keladi. O‘zing haqingda 10 ta savolga javob berasan, archangni ulashasan, do‘stlar topadi, eng yaxshi topgan tepaga chiqadi. 3 milliondan ortiq o‘yinchi faqat Instagram storylardan kelgan. Reklamaga 0 so‘m sarfladim, birinchi kechaning ko‘p qismini esa serverni qayta ishga tushirish bilan o‘tkazdim.'),
    links: [{label: t('Live counter', 'Jonli hisoblagich'), href: 'https://www.archa.site'}, {label: t('The numbers', 'Raqamlar'), href: TG(3241)}]},
  {q: t('What are you looking for?', 'Nima izlayapsiz?'), a: t(
    'A startup residency or accelerator abroad for summer 2027, after my foundation year. Also: stages to speak on, hackathons to judge or join, and founders and investors who want to build with young people in Central Asia.',
    'Foundation yilidan keyin, 2027-yil yozida chet eldagi startap rezidentlik yoki akselerator. Shuningdek: chiqish qilish uchun sahnalar, hakam yoki ishtirokchi bo‘ladigan xakatonlar va Markaziy Osiyo yoshlari bilan birga qurishni istagan asoschi va investorlar.')},
  {q: t('Can I invite you to speak?', 'Sizni chiqishga taklif qilsam bo‘ladimi?'), a: t(
    'Yes. I speak in English and Uzbek, at schools, universities, camps and conferences. Write the date, the audience and the topic below, and grab the press kit for bios and photos.',
    'Albatta. Ingliz va o‘zbek tillarida maktab, universitet, lager va konferensiyalarda chiqish qilaman. Quyida sana, auditoriya va mavzuni yozing, bio va rasmlar uchun press-kitni oling.'),
    links: [{label: t('Press kit', 'Press-kit'), href: '/press'}]},
];

// Pages for a single program or reviewer: alisherov.com/for/<slug>. Opens are tracked in /admin.
export type Program = {slug: string; name: string; note: T; deadline?: string};

export const programs: Program[] = [
  {slug: 'appworks', name: 'AppWorks Accelerator', deadline: '2026-12-27', note: t('', '')},
  {slug: 'the-bridge', name: 'The Bridge', deadline: '2027-01-10', note: t('', '')},
  {slug: 'iterative', name: 'Iterative', deadline: '2027-01-11', note: t('', '')},
  {slug: 'founder-institute', name: 'Founder Institute', deadline: '2027-01-26', note: t('', '')},
  {slug: 'yc', name: 'Y Combinator', deadline: '2027-02-15', note: t('', '')},
  {slug: 'speedrun', name: 'a16z speedrun', note: t('', '')},
  {slug: 'founders-inc', name: 'Founders Inc', note: t('', '')},
  {slug: 'z-fellows', name: 'Z Fellows', note: t('', '')},
  {slug: 'emergent-ventures', name: 'Emergent Ventures', note: t('', '')},
];

export const bios = {
  short: t(
    'Nurbek Alisherov is an 18-year-old founder from Uzbekistan. He built EduGrants, a scholarship platform used by 300,000+ students across Central Asia, and Archa, a game that reached 6 million players in 10 days without ads. He co-founded Empira, an AI lab for schools, and studies AI and entrepreneurship at British Management University in Tashkent.',
    'Nurbek Alisherov: O‘zbekistonlik 18 yoshli asoschi. U Markaziy Osiyo bo‘ylab 300 000+ talaba foydalanadigan EduGrants grantlar platformasini va reklamasiz 10 kunda 6 million o‘yinchiga yetgan Archa o‘yinini qurgan. Maktablar uchun AI laboratoriya Empira’ning hammuassisi. Toshkentdagi British Management University’da AI va tadbirkorlik yo‘nalishida o‘qiydi.'),
  long: t(
    'Nurbek Alisherov grew up in Namangan, Uzbekistan, taking apart radios and DVD players. In 2023 he started a Telegram channel explaining scholarships in Uzbek; it became EduGrants, now used by 300,000+ students and backed by a 100M so‘m government grant. He co-founded MentorGo, where 3,000+ students book mentors who studied abroad, and Empira, an AI 3D lab for schools that won 1st place in EdTech at the National AI Hackathon and is now a Startup Garage resident with paying teachers. In December 2026 his New Year game Archa reached 6 million players in 10 days with no ad spend; he sold it for $10,000. The same month he placed 3rd at the President Tech Award ($50,000). He mentors at Digital Generation Uzbekistan camps, co-founded the BMU AI Club, and studies at British Management University in Tashkent on a full scholarship, a choice he made over full-ride offers in Hong Kong and China.',
    'Nurbek Alisherov Namanganda radio va DVD pleyerlarni ochib o‘sgan. 2023-yilda grantlarni o‘zbek tilida tushuntiradigan Telegram kanal ochdi; u EduGrants’ga aylandi, bugun undan 300 000+ talaba foydalanadi va loyiha 100 million so‘mlik davlat grantini yutgan. U 3 000+ talaba chet elda o‘qigan mentorlar bilan bog‘lanadigan MentorGo va Milliy AI xakatonida EdTech yo‘nalishida 1-o‘rinni olgan, hozir pul to‘lovchi o‘qituvchilari bor Startup Garage rezidenti Empira’ning hammuassisi. 2026-yil dekabrida uning Archa yangi yil o‘yini reklamasiz 10 kunda 6 million o‘yinchiga yetdi va u o‘yinni $10 000 ga sotdi. O‘sha oyda President Tech Award’da 3-o‘rin ($50 000) oldi. Digital Generation Uzbekistan lagerlarida mentor, BMU AI Club hammuassisi. Gonkong va Xitoydagi to‘liq grantli takliflar o‘rniga Toshkentdagi British Management University’ni to‘liq grant bilan tanlagan.'),
};

// CV (English). /resume renders this; `npm run cv` prints it to public/cv.pdf.
export const cv = {
  education: [
    {org: 'British Management University', place: 'Tashkent, Uzbekistan', what: 'Bachelor’s programme, Foundation Year (validated by the University of Reading, UK)', when: 'Sept 2026 – 2030', note: 'Full scholarship. Chose it over full-ride offers in Hong Kong and China to keep building in Uzbekistan.'},
    {org: 'NIS AI School', place: 'Namangan, Uzbekistan', what: 'High school diploma. GPA 5.0 / 5.0', when: 'Sept 2025 – June 2026', note: 'Full scholarship ($3,000 a year). School President: ran 10+ projects, including an Ideathon for 100+ students.'},
    {org: 'Target International School', place: 'Tashkent, Uzbekistan', what: 'High school. GPA 5.0 / 5.0', when: 'Sept 2024 – June 2025', note: 'Full scholarship ($5,000 a year). 1st place, National Business Championship.'},
    {org: 'Najot Ta’lim', place: 'Tashkent, Uzbekistan', what: 'Backend engineering programme', when: 'Apr 2023 – May 2024', note: 'Full one-year scholarship ($4,000). Where I learned to code and started doing hackathons.'},
  ],
  experience: [
    {org: 'EduGrants', link: 'edugrants.uz', role: 'Founder & CEO', when: 'Aug 2023 – Present', points: [
      'Grew a Telegram channel into a scholarship platform used by 300,000+ students across Central Asia, by posting verified opportunities in Uzbek every day.',
      'Earned $10,000+ from ads and partnerships, and won a 100M UZS government grant from the Specialized Schools Agency.',
      'Built an AI agent that drafts announcements from opportunity pages. Hosted EduCast, 20+ interviews with scholarship winners.']},
    {org: 'Empira', link: 'empira.uz', role: 'Co-Founder & CEO', when: 'Sept 2026 – Present', points: [
      'Won 1st place in the EdTech track of the National AI Hackathon (150+ participants): our team of five built, in 72 hours, a lab where a scanned textbook page becomes a 3D experiment with an AI tutor that speaks Uzbek.',
      'Took it from prototype to a place in Startup Garage; 30 teachers now pay for it.']},
    {org: 'MentorGo', link: 'mentorgo.uz', role: 'Co-Founder & CTO', when: 'Dec 2024 – Present', points: [
      'Built and run a mentoring platform with a team of four: 3,000+ users and 200+ sessions a month. Students who used it have won $1M+ in scholarships.',
      '1st place out of 25 projects at IT Park’s Startup Day.']},
    {org: 'Atlon.uz', link: 'atlon.uz', role: 'CTO', when: 'Jul 2026 – Present', points: ['Run the tech for a youth leadership platform: 500+ participants and 20+ events in 12 cities.']},
    {org: 'Startup Ambassadors', link: 'Uzbekistan', role: 'Project Manager', when: 'Jan 2026 – Present', points: ['Coordinate a national network of 200+ youth startup ambassadors, backed by the Youth Affairs Agency. Promoted from assistant manager; named Best Employee.']},
    {org: 'Lumora', link: 'Uzbekistan', role: 'Co-Founder & Media Director', when: 'Jul 2025 – Dec 2025', points: ['Co-ran national IT case competitions where student teams solve a real company problem: 15 competitions in 10 regions, 1,000+ students, 15 industry partners.']},
    {org: 'New Uzbekistan University', link: 'Tashkent, Uzbekistan', role: 'AI Researcher & Engineer', when: 'Jun 2024 – Jul 2024', points: ['Built DavomatAI, an AI attendance system that saved teachers about 4 hours a month of manual record-keeping in the pilot.']},
  ],
  leadership: [
    {org: 'Digital Generation Uzbekistan', role: 'AI Mentor', when: 'Mar 2024 – Present', text: 'Taught AI and no-code tools to 350+ students across 4 national camps; designed the curriculum for students with disabilities and from underrepresented regions.'},
    {org: 'INNO Technopark', role: 'Youth initiatives', when: 'Nov 2026 – Present', text: 'With the director, setting up a path for young founders from hackathon to incubation to an office at the technopark.'},
    {org: 'BMU AI Club', role: 'Co-Founder', when: 'Nov 2026 – Present', text: 'Weekly meetups where university students learn AI tools and build with them.'},
    {org: 'StartUpper', role: 'Founder community and Telegram bot', when: '2026 – Present', text: 'My team runs it, including Start 7, an online marathon for young founders.'},
  ],
  projects: [
    {org: 'Archa', what: 'a New Year game for friends (archa.site)', when: 'Nov – Dec 2026', text: 'Friends guess your answers, and whoever knows you best ends up at the top of your tree. 6M+ players in 10 days with 0 so‘m spent on ads; kept it running through tens of server crashes on the first night, then sold it for $10,000.'},
    {org: 'alisherov.com', what: 'this site', when: 'Next.js, TypeScript', text: 'One data file drives the site in English and Uzbek, a press kit, per-program pages with open tracking, and this CV.'},
  ],
  honors: [
    {name: 'President Tech Award', text: '3rd place: $50,000 prize, Uzbekistan’s national tech startup award', when: '2026'},
    {name: 'Mirzo Ulug‘bek Vorislari', text: 'republic stage winner: top 35 of 48,000+ applicants nationwide', when: '2026'},
    {name: 'LaunchX', text: 'entrepreneurship programme: under 10% acceptance, 99% scholarship ($4,950 of $5,000)', when: '2025'},
    {name: 'NYU Abu Dhabi', text: 'selected for the summer pre-college programme', when: '2025'},
    {name: 'Top 100 Students of Uzbekistan', text: 'Ministry of Pre-School and School Education; selected from 20,000', when: '2023'},
    {name: 'Kelajak Yoshlari', text: 'chosen from 1,500+ applicants for full scholarships at Najot Ta’lim and Cambridge Learning Centre', when: '2023'},
  ],
  skills: [
    ['Code', 'Python, JavaScript and TypeScript (Next.js), PHP (Laravel), PostgreSQL, Telegram bots, LLM APIs (Claude, Gemini)'],
    ['Languages', 'Uzbek (native), English (IELTS 7.0, Writing 7.5), Russian (elementary)'],
    ['Writing', 'a blog on startups, AI and studying abroad, in Uzbek and English (t.me/uzalisherov)'],
    ['Interests', 'our family’s apple orchard in Namangan, hackathons, and old operating systems'],
  ],
};
