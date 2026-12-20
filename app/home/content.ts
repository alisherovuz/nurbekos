// Content for the alisherov.com home page. Plain data: edit here and redeploy.

const M = '/media/site';

export const stats = [
  {to: 6, prefix: '', suffix: 'M+', decimals: 1, label: 'people played Archa. Sold it after 10 days'},
  {to: 300, prefix: '', suffix: 'K+', decimals: 0, label: 'students use EduGrants across Central Asia'},
  {to: 1, prefix: '$', suffix: 'M+', decimals: 1, label: 'in scholarships won through MentorGo'},
];

export const story = [
  {label: 'Grandpa', text: 'My grandpa was a military man, and he loved his souvenirs. I used to sit quietly next to him while he took them apart and put them back together in seconds, telling me about the long nights he spent fixing every part until it worked. I tried to help. Mostly I just handed him the pieces and stared.'},
  {label: 'The missing wire', text: 'Then I started taking things apart myself. A radio. A printer. An old computer. One day, our DVD player. When I put it back together, nothing happened. One tiny wire was loose. I fixed it, the red light came on, and I got it: every small thing matters. My parents thought I was wasting my time. My grandpa knew I was learning.'},
  {label: 'Age 6', text: 'My dad gave me my first computer. Windows XP. My friends came over to play GTA, and for a long time I honestly thought “code” meant cheat codes ;) Soon I was the one teachers and neighbours in our village called when something didn’t work. Then YouTube taught me “Hello World”, and I never really stopped.'},
  {label: '“You need experience”', text: 'My friends and I looked everywhere for internships and heard the same answer every time. So we built the thing we needed: Lumora, where students solve real company cases. Before that, a Telegram channel sharing scholarships in Uzbek, which slowly became EduGrants. At one camp, a quiet ninth-grader couldn’t read basic Python on day one. A week later, he proudly showed me his first project. That’s why I do all this.'},
  {label: 'Now', text: 'I study at British Management University and build with my team from a garage. Not a real garage, a house in a regular mahalla, with a little shop inside where there’s no seller: you pay by card and take what you need. Next I want students here to actually meet mentors, investors and founders from abroad, and build stuff that fixes real problems at home.'},
];

export const storyButtons = ['How it started →', 'Then? →', 'And then? →', 'Then what? →', 'And now? →', 'Photos →', 'Back to the start ↺'];

export const storyPhotos = [
  {src: `${M}/about-nis-talk.webp`, alt: 'Giving a talk at a school'},
  {src: `${M}/about-mentoring.webp`, alt: 'Mentoring students'},
  {src: `${M}/about-expo.webp`, alt: 'Showing a project at an expo'},
  {src: `${M}/about-team.webp`, alt: 'With the team'},
];

export type Work = {kind: 'started' | 'teams'; name: string; role: string; when: string; logo: string; text: string; stat: string; url?: string};

export const work: Work[] = [
  {kind: 'started', name: 'EduGrants', role: 'Founder & CEO', when: '2023 – now', logo: `${M}/edugrants.png`, url: 'https://edugrants.uz', text: 'Scholarships explained in Uzbek. Started as one Telegram channel, now one of the biggest education projects in Central Asia.', stat: '300K+ students'},
  {kind: 'started', name: 'Empira', role: 'Co-Founder & CEO', when: '2026 – now', logo: `${M}/empira.png`, url: 'https://empira.uz', text: 'An AI lab for schools: textbook pages turn into 3D experiments, with a tutor that speaks Uzbek. Built in 72 hours at a hackathon. 30 teachers already pay for it.', stat: '30 paying teachers · Startup Garage resident'},
  {kind: 'started', name: 'MentorGo', role: 'Co-Founder & CTO', when: '2024 – now', logo: `${M}/mentorgo.png`, url: 'https://mentorgo.uz', text: 'Students meet mentors who already studied abroad. Just turned 2.', stat: '3,000+ users · 57 mentors'},
  {kind: 'started', name: 'Archa', role: 'Creator', when: 'Nov – Dec 2026', logo: `${M}/archa.svg`, url: 'https://www.archa.site', text: 'A small New Year game: friends guess your answers, and whoever knows you best ends up at the top of your tree. The server went down tens of times the first night. Sold it after 10 days.', stat: '6M+ players · 0 so‘m spent on ads'},
  {kind: 'teams', name: 'Atlon.uz', role: 'CTO', when: '2026 – now', logo: `${M}/atlon.png`, url: 'https://atlon.uz', text: 'Young people run real projects in their own cities. I do the tech.', stat: '500+ participants · 12 cities'},
  {kind: 'teams', name: 'Digital Generation Uzbekistan', role: 'AI Mentor', when: '2024 – now', logo: `${M}/digital-generation.png`, url: 'https://digitalgeneration.uz', text: 'I teach AI and no-code at national camps, also for students with disabilities and from small regions.', stat: '350+ students · 4 national camps'},
  {kind: 'started', name: 'Lumora', role: 'Co-Founder & Media Director', when: '2025', logo: `${M}/lumora.png`, text: 'A national IT case competition. Student teams get real company cases and defend working solutions.', stat: '15 competitions · 1,000+ students'},
  {kind: 'started', name: 'BMU AI Club', role: 'Co-Founder', when: '2026 – now', logo: `${M}/bmu.png`, url: 'https://t.me/bmuaiclub', text: 'Every Thursday at my university, students learn AI tools and build things with them.', stat: 'Weekly meetups'},
  {kind: 'teams', name: 'INNO Technopark', role: 'Youth initiatives', when: '2026 – now', logo: `${M}/inno.png`, text: 'Building a path for school and university founders: hackathon, then pre-incubation, then an office at INNO.', stat: 'Hackathon → incubation'},
  {kind: 'teams', name: 'Startup Ambassadors', role: 'Project Manager', when: '2026', logo: `${M}/startup-ambassadors.png`, url: 'https://www.startupambassadors.uz', text: 'A nationwide youth startup network by the Youth Affairs Agency. Started as an assistant, left as Project Manager.', stat: 'Named Best Employee'},
  {kind: 'teams', name: 'New Uzbekistan University', role: 'AI Researcher & Engineer', when: '2024', logo: `${M}/newuu.png`, url: 'https://newuu.uz', text: 'Built DavomatAI, a face-recognition attendance system, so teachers could stop doing roll calls by hand.', stat: '~4 hours a month saved per teacher'},
];

export const awards = [
  {name: 'President Tech Award · 3rd place', note: '$50K prize · Uzbekistan’s national tech startup award', year: '2026', photos: []},
  {name: '10+ hackathon wins', note: 'National and university hackathons', year: '2023–2026', photos: ['hk1', 'hk3', 'hk2', 'hk4']},
  {name: '100M UZS government grant', note: 'EduGrants · Specialized Schools Agency', year: '2026', photos: ['grant1', 'grant2']},
  {name: 'Mirzo Ulug‘bek Vorislari · Republic winner', note: 'Top 35 of 48,000+ applicants', year: '2026', photos: ['mirzo1', 'mirzo2']},
  {name: 'IT Park Startup Day · 1st of 25', note: 'MentorGo · IT Park Uzbekistan', year: '2025', photos: ['itpark1', 'itpark2']},
  {name: 'LaunchX · 99% scholarship', note: 'Entrepreneurship programme', year: '2025', photos: ['launchx1', 'launchx2']},
  {name: 'Business Championship · 1st place', note: 'Target International School', year: '2024', photos: []},
  {name: 'Top 100 Students of Uzbekistan', note: 'Ministry of Education', year: '2023', photos: ['top1', 'top2']},
  {name: 'Kelajak Yoshlari', note: 'Najot Ta’lim & Cambridge Learning Centre', year: '2023', photos: []},
].map(a => ({...a, photos: a.photos.map(p => `${M}/${p}.webp`)}));

export const topics = ['Collaboration', 'Speaking or event', 'Mentoring', 'Investment', 'Just saying hi'];

export const links = {
  telegram: 'https://t.me/uzalisherov',
  linkedin: 'https://www.linkedin.com/in/uzalisherov/',
  cv: '/cv',
};
