export const PROFILE = {
  name: 'Hatake Kakashi',
  realName: 'Nitiz Sharma',
  first: 'NITIZ',
  last: 'SHARMA',
  title: 'NITIZ',
  subtitle: 'SHARMA',
  role: 'Graphic Designer',
  summary:
    'Graphic Designer with 3 years of experience and 20+ clients worldwide. I design social media posts, print material, thumbnails and logos. I focus on solving real problems.',
  email: 'sharmanitiz088@gmail.com',
  github: 'https://github.com/lohithadamisetti123',
  linkedin: 'https://www.linkedin.com/in/lohitha-damisetti-2bb36829a',
  resume: '/resume.pdf',
};

export type ProfileId = 'recruiter' | 'developer' | 'hackathon' | 'browsing';
export const VIEWERS: { id: ProfileId; name: string; color: string; icon: 'eye' | 'kunai' | 'leaf' | 'shuriken'; line: string }[] = [
  { id: 'recruiter', name: 'Recruiter', color: '#e50914', icon: 'eye', line: 'Looking for your next full stack hire? You picked the right show.' },
  { id: 'developer', name: 'Developer', color: '#2f6fed', icon: 'kunai', line: 'Fellow developer — the source code of every mission is on GitHub.' },
  { id: 'hackathon', name: 'Hackathon Squad', color: '#f5b301', icon: 'shuriken', line: 'Need a teammate who ships at 3 a.m.? Top 100 at Myntra HackerRamp.' },
  { id: 'browsing', name: 'Just Browsing', color: '#1db954', icon: 'leaf', line: 'Grab some popcorn. The mask comes off in a few scrolls.' },
];

// Subtitles shown while the hero "plays" (keyed by hero scroll progress)
export const SUBTITLES: { from: number; to: number; text: string; sfx?: boolean }[] = [
  { from: 0.05, to: 0.22, text: 'Everyone keeps asking what’s under the mask.' },
  { from: 0.22, to: 0.38, text: 'Fine. Just this once.' },
  { from: 0.38, to: 0.55, text: 'No more missions. No more shadows.' },
  { from: 0.55, to: 0.72, text: 'These days… I design.' },
  { from: 0.72, to: 0.905, text: 'Graphic Designer. Shall we begin?' },
];

// Official tool logos (public/logos). logoFor('Illustrator · 95%') -> '/logos/illustrator.svg'
export const TOOL_LOGOS: Record<string, string> = {
  Illustrator: '/logos/illustrator.svg',
  Photoshop: '/logos/photoshop.svg',
  CorelDraw: '/logos/coreldraw.svg',
  Canva: '/logos/canva.svg',
};
export const logoFor = (name: string) => TOOL_LOGOS[name.split(' ')[0]];

export const STATS = [
  { value: 95, suffix: '%', label: 'Illustrator' },
  { value: 85, suffix: '%', label: 'Photoshop' },
  { value: 80, suffix: '%', label: 'CorelDraw' },
  { value: 60, suffix: '%', label: 'Canva' },
];

export const TOP10 = [
  { name: 'Illustrator', genre: 'Tool', hue: 30 },
  { name: 'Photoshop', genre: 'Tool', hue: 205 },
  { name: 'CorelDraw', genre: 'Tool', hue: 120 },
  { name: 'Canva', genre: 'Tool', hue: 190 },
  { name: 'Logo Design', genre: 'Service', hue: 0 },
  { name: 'Social Media Post', genre: 'Service', hue: 330 },
  { name: 'Printing Design', genre: 'Service', hue: 48 },
  { name: 'Thumbnail Design', genre: 'Service', hue: 270 },
];

export const SKILL_GENRES = [
  { name: 'Design Tools', items: ['Illustrator · 95%', 'Photoshop · 85%', 'CorelDraw · 80%', 'Canva · 60%'] },
  { name: 'Services', items: ['Social Media Post', 'Printing Design', 'Thumbnail Design', 'Logo Design'] },
  { name: 'Web', items: ['Landing Page Design', 'Website Appearance'] },
  { name: 'Marketing', items: ['Social Media', 'Marketing Design', 'Printing'] },
];

export const EPISODES = [
  {
    id: 'policyguard',
    ep: 1,
    name: 'PolicyGuard AI',
    tagline: 'The fine print never stood a chance.',
    still: '/stills/masked.jpg',
    tint: '#e50914',
    rank: 'S-Rank',
    match: 98,
    url: 'https://github.com/lohithadamisetti123/PolicyGuard-AI',
    desc: 'An AI-powered platform that analyzes privacy policies and legal contracts across web, desktop and mobile apps, with risk detection, privacy alerts and AI-generated risk scores.',
    genres: ['AI', 'Legal-tech', 'Cross-platform'],
    tech: ['React.js', 'React Native', 'Electron.js', 'Node.js', 'Express.js', 'MongoDB Atlas', 'OpenAI API', 'Prompt Engineering', 'NLP', 'Tailwind CSS', 'JWT', 'Docker', 'REST APIs'],
  },
  {
    id: 'heatmap',
    ep: 2,
    name: 'Software Release Risk Heatmap',
    tagline: 'It saw the outage before you did.',
    still: '/stills/face.jpg',
    tint: '#2f6fed',
    rank: 'S-Rank',
    match: 96,
    url: 'https://github.com/lohithadamisetti123/Software-Release-Risk-Heatmap',
    desc: 'A full-stack ML platform that uses Random Forest to classify software releases by risk level, with an interactive heatmap dashboard for real-time risk monitoring across teams and modules.',
    genres: ['Machine Learning', 'Dashboards', 'DevOps'],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'Python', 'FastAPI', 'scikit-learn', 'PostgreSQL', 'JWT', 'REST APIs'],
  },
  {
    id: 'starcloset',
    ep: 3,
    name: 'StarCloset – Myntra Bharat AI',
    tagline: 'Head-to-toe. Occasion-ready. On budget.',
    still: '/stills/kunai.jpg',
    tint: '#f5b301',
    rank: 'S-Rank',
    match: 97,
    url: 'https://github.com/lohithadamisetti123/weforshe-starcloset',
    desc: 'An AI fashion platform that turns preferences, occasions and budgets into personalized head-to-toe outfits, with conversational AI, stylist personas and a scalable recommendation engine.',
    genres: ['Gen-AI', 'Fashion', 'Recommendations'],
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Go', 'Gin', 'PostgreSQL', 'Redis', 'AI/LLM', 'REST APIs'],
  },
];

export const AWARDS = [
  { laurel: 'GLOBAL REACH', title: '20+ Clients', sub: 'Worked with clients globally' },
  { laurel: 'EXPERIENCE', title: '3 Years', sub: 'Graphic Design' },
  { laurel: 'CERTIFIED', title: 'Graphic & Video Editing', sub: 'Arena Animation · 2022 – 2023' },
];

export const CERTS = [
  { by: 'Arena Animation', title: 'Graphic & Video Editing Certificate Course', hue: 205 },
];

export const SEASONS = [
  {
    label: 'Season 1',
    name: 'The School Arc',
    years: '2016',
    episodes: [{ title: 'High School', where: 'Sophia High School, Partapur, Meerut', note: 'Completed High School in 2016.', still: '/stills/pull.jpg' }],
  },
  {
    label: 'Season 2',
    name: 'The Intermediate Arc',
    years: '2018',
    episodes: [{ title: 'Intermediate', where: 'Swami Vivekanand Inter College, Partapur, Meerut', note: 'Completed Intermediate in 2018.', still: '/stills/vest.jpg' }],
  },
  {
    label: 'Season 3',
    name: 'The Training Arc',
    years: '2022 – 2023',
    episodes: [{ title: 'Graphic & Video Editing Certificate Course', where: 'Arena Animation', note: 'Certificate course in graphic design and video editing.', still: '/stills/hand.jpg' }],
  },
  {
    label: 'Season 4',
    name: 'The Mission Arc',
    years: '2023 – 2025',
    episodes: [{ title: 'Graphic Designer', where: 'National Bodyline', note: 'Handled graphic design for the landing page under the company’s supervision. Designed graphics to improve marketing, website appearance and print material.', still: '/stills/calm.jpg' }],
  },
  {
    label: 'Season 5',
    name: 'The Current Arc',
    years: '2025 – Present',
    episodes: [{ title: 'Graphic Designer', where: 'SRM Institute of Science and Technology (Delhi-NCR Campus)', note: 'Handled graphic design for the landing page under the institute’s supervision. Designed graphics to improve social media, website appearance and print material.', still: '/stills/face.jpg' }],
  },
];
