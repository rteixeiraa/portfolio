import type { Technology } from './technologies'

export const profile = {
  website: 'https://rteixeira.pt/',
  github: 'https://github.com/rteixeiraa',
  linkedin: 'https://www.linkedin.com/in/rodrigofteixeira',
  email: 'rodrigoteixeira0913@gmail.com',
}

export type Screenshot = { src: string; caption: string }

export type ProjectGallery = {
  title: string
  screenshots: Screenshot[]
  portrait?: boolean
}

export type Project = {
  id: string
  title: string
  homeTitle?: string
  summary: string
  date: string
  month: string
  technologies: Technology[]
  course?: { name: string; academicYear: string }
  contributions: string[]
  homeContributions?: string[]
  detail: string
  url?: string
  ongoing?: boolean
  playUrl?: string
  youtubeId?: string
  videoPoster?: string
  galleries?: ProjectGallery[]
}

export const projects: Project[] = [
  {
    id: 'elio',
    contributions: [
      'Built a Java terminal RPG featuring character classes, upgrade progression, and enemy waves.',
      'Implemented melee sword and ranged combat mechanics alongside a real-time gameplay HUD manager.',
      'Wrote JUnit test suites validating melee and ranged attack behavior across game states.',
    ],
    galleries: [
      {
        title: 'Screenshots',
        screenshots: [
          { src: '/projects/elio/menu.webp', caption: 'Elio title screen' },
          {
            src: '/projects/elio/gameplay.webp',
            caption: 'Surviving the first wave',
          },
        ],
      },
    ],
    title: 'Elio',
    date: 'Dec 2025',
    month: '2025-12',
    summary: 'A terminal RPG set in a zombie apocalypse.',
    technologies: ['Java', 'Gradle'],
    course: {
      name: 'Software Design and Testing Laboratory',
      academicYear: '2025/26',
    },
    detail:
      'Elio is a terminal RPG about surviving a zombie apocalypse and recovering an artifact. Players choose a character class and unlock upgrades as the encounters get harder.',
  },
  {
    id: 'flow',
    contributions: [
      'Modeled conference-reviewer matching as a max-flow network with capacity and topic constraints.',
      'Implemented Ford–Fulkerson in C++ with an interactive CLI to switch between max-flow solvers.',
      'Built reviewer risk-analysis logic and Graphviz DOT network export with Doxygen documentation.',
    ],
    title: 'MaxFlow',
    date: 'Mar 2026',
    month: '2026-03',
    summary: 'Matching conference papers with reviewers.',
    technologies: ['C++'],
    course: { name: 'Algorithm Design Project 1', academicYear: '2025/26' },
    detail:
      'MaxFlow helps scientific conference organizers assign as many submissions as possible to qualified reviewers while respecting each reviewer’s workload limit.',
    url: 'https://github.com/rteixeiraa/da-project',
  },
  {
    id: 'color',
    contributions: [
      'Implemented the C++ interference-graph model, parser, and batch/interactive CLI architecture.',
      'Built and optimized DSATUR graph coloring alongside greedy, spilling, and clique allocators.',
      'Engineered live-range web splitting with gap detection, colorability checks, and spill scoring.',
      'Added split/spill benchmarking counters, Graphviz DOT visualization, and complexity analysis.',
    ],
    title: 'Graph Coloring',
    date: 'May 2026',
    month: '2026-05',
    summary: 'Compiler register allocation through graph coloring.',
    technologies: ['C++'],
    course: { name: 'Algorithm Design Project 2', academicYear: '2025/26' },
    detail:
      'Graph Coloring compares four strategies a compiler can use to keep program values in a limited number of CPU registers. Values that are live at the same time are represented as neighbors in an interference graph.',
    url: 'https://github.com/rteixeiraa/da-project-2',
  },
  {
    id: 'pulse',
    contributions: [
      'Designed the SQLite schema, migration scripts, and OOP PHP data layer for classes and bookings.',
      'Built session-based auth, CSRF protection, role access control, profile uploads, and soft-delete.',
      'Developed member, trainer, and admin dashboards with class enrollment and live weekly calendars.',
      'Implemented AJAX instant search for admin tables, trainer/class filters, and async confirmations.',
      'Built the ratings and reviews module for classes and personal training, plus toast notifications.',
    ],
    galleries: [
      {
        title: 'Public pages',
        screenshots: [
          { src: '/projects/pulse/home.webp', caption: 'Home' },
          { src: '/projects/pulse/classes.webp', caption: 'Group classes' },
          { src: '/projects/pulse/login.webp', caption: 'Sign-in' },
          { src: '/projects/pulse/signup.webp', caption: 'Registration' },
        ],
      },
      {
        title: 'Member account',
        screenshots: [
          {
            src: '/projects/pulse/member-dashboard.webp',
            caption: 'Member dashboard',
          },
          {
            src: '/projects/pulse/member-calendar.webp',
            caption: 'Class calendar',
          },
          {
            src: '/projects/pulse/membership.webp',
            caption: 'Membership plans',
          },
          {
            src: '/projects/pulse/equipment.webp',
            caption: 'Equipment availability',
          },
          {
            src: '/projects/pulse/trainers.webp',
            caption: 'Personal trainers',
          },
          {
            src: '/projects/pulse/trainer-profile.webp',
            caption: 'Trainer profile and booking schedule',
          },
        ],
      },
      {
        title: 'Trainer account',
        screenshots: [
          {
            src: '/projects/pulse/trainer-dashboard.webp',
            caption: 'Trainer dashboard and group classes',
          },
          {
            src: '/projects/pulse/trainer-individual.webp',
            caption: 'Individual training schedule',
          },
        ],
      },
      {
        title: 'Admin account',
        screenshots: [
          {
            src: '/projects/pulse/admin-dashboard.webp',
            caption: 'Admin analytics',
          },
          {
            src: '/projects/pulse/admin-users.webp',
            caption: 'User management',
          },
          {
            src: '/projects/pulse/admin-classes.webp',
            caption: 'Class management',
          },
          {
            src: '/projects/pulse/admin-equipment.webp',
            caption: 'Equipment management',
          },
        ],
      },
    ],
    title: 'PulseGym',
    date: 'May 2026',
    month: '2026-05',
    summary: 'Class scheduling and membership management for a gym.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQLite'],
    course: { name: 'Web Languages and Technologies', academicYear: '2025/26' },
    detail:
      'PulseGym is a web app for gym bookings and administration. Members book classes and personal training, trainers manage schedules and rosters, and administrators oversee memberships and equipment.',
  },
  {
    id: 'clutch',
    contributions: [
      'Led backlog prioritization and user stories as Product Owner on a 3-person Scrum team.',
      'Built a React Native peer-tutoring app with live chat and QR-code session verification.',
      'Implemented badge criteria and scheduled weekly leaderboard awards in Convex with unit tests.',
      'Added public-profile navigation across leaderboard and session screens with Maestro E2E tests.',
    ],
    youtubeId: 'JZyJXNlv0VE',
    videoPoster: '/projects/clutch/walkthrough-poster.webp',
    title: 'Clutch',
    date: 'Feb-Jun 2026',
    month: '2026-06',
    summary:
      'A campus peer-tutoring app built by a three-person Software Engineering team.',
    technologies: ['React Native', 'Expo', 'TypeScript', 'Convex'],
    course: { name: 'Software Engineering Project', academicYear: '2025/26' },
    detail:
      'Clutch is a campus peer-tutoring app for FEUP students. A student requests help for a course, uses the map and chat to meet a peer, and verifies the session with a QR code.',
    galleries: [
      {
        title: 'Screenshots',
        portrait: true,
        screenshots: [
          {
            src: '/projects/clutch/request-help.webp',
            caption: 'Searching for a nearby tutor in the selected course',
          },
          {
            src: '/projects/clutch/session-chat.webp',
            caption:
              'Active tutoring session with a timer, QR verification, and chat',
          },
          {
            src: '/projects/clutch/leaderboard.webp',
            caption: 'Weekly course and individual karma rankings',
          },
        ],
      },
    ],
  },
  {
    id: 'sushi',
    contributions: [
      'Built a C arcade game on MINIX over custom low-level input, graphics, and RTC drivers.',
      'Engineered fixed-point gravity physics, mouse trails, cutting profiles, and quick-slash combos.',
      'Implemented a wave scheduler with difficulty scaling, boss encounters, and keyboard combos.',
      'Integrated RTC-seeded PRNG for deterministic round replays and built a custom bitmap font HUD.',
    ],
    galleries: [
      {
        title: 'Screenshots',
        screenshots: [
          {
            src: '/projects/sushi/menu.webp',
            caption: 'Sushi Slash title screen',
          },
          {
            src: '/projects/sushi/gameplay.webp',
            caption: 'Single-player round on LCOM Arcade',
          },
          { src: '/projects/sushi/bombs.webp', caption: 'A bomb in play' },
          {
            src: '/projects/sushi/game-over.webp',
            caption: 'Game Over and round statistics',
          },
        ],
      },
    ],
    playUrl: 'https://arcade.rgo.pt/share/dr-sushi-slash',
    title: 'Sushi Slash',
    date: 'Jun 2026',
    month: '2026-06',
    summary: 'A sushi-slicing arcade game built for MINIX.',
    technologies: ['C', 'MINIX'],
    course: { name: 'Computer Laboratory', academicYear: '2025/26' },
    detail:
      'Sushi Slash is a MINIX arcade game where players slice flying sushi and dodge bombs. They can replay a round with the same seed to compare scores.',
    url: 'https://github.com/rteixeiraa/lcom-sushi-slash',
  },
  {
    ongoing: true,
    id: 'openfloat',
    contributions: [
      'Build an open-source Counter-Strike 2 marketplace supporting item listings, trading, and auctions.',
      'Develop Laravel admin tools for user management, inventory inspection, and platform analytics.',
      'Implement listing moderation and report-review workflows covered by Laravel feature tests.',
      'Design OpenAPI endpoints for marketplace operations to enforce consistency and security.',
    ],
    galleries: [
      {
        title: 'Screenshots',
        screenshots: [
          {
            src: '/projects/openfloat/home.webp',
            caption: 'OpenFloat home page',
          },
          {
            src: '/projects/openfloat/market.webp',
            caption: 'Marketplace listings',
          },
        ],
      },
    ],
    title: 'OpenFloat',
    date: 'Sep 2026',
    month: '2026-09',
    summary: 'An open-source marketplace for Counter-Strike 2 items.',
    technologies: [
      'PHP',
      'Laravel',
      'PostgreSQL',
      'Docker',
      'Tailwind CSS',
      'Vite',
      'OpenAPI',
    ],
    course: {
      name: 'Database and Web Applications Laboratory',
      academicYear: '2026/27',
    },
    detail:
      'OpenFloat is an open-source marketplace in development for Counter-Strike 2 collectors. It is designed to let people browse, buy, sell, and auction skins while comparing the details that distinguish individual items.',
    url: 'https://github.com/getopenfloat/openfloat',
  },
  {
    id: 'serial',
    contributions: [
      'Implemented Stop-and-Wait ARQ with checksums, retransmissions and duplicate detection.',
      'Validated file size and metadata before accepting a transfer as complete.',
      'Ran 380 transfers in Python to measure the effects of frame size, delay, errors and link speed.',
      'Measured a rise in efficiency from 61.5% to 77.4% as frames grew from 64 to 1,000 bytes.',
    ],
    galleries: [
      {
        title: 'Transfer and benchmarks',
        screenshots: [
          {
            src: '/projects/serial/receiver.png',
            caption:
              'Serial receiver logs and a byte-for-byte comparison of the transferred GIF',
          },
          {
            src: '/projects/serial/efficiency-frame-size.svg',
            caption: 'Measured and predicted transfer efficiency by frame size',
          },
        ],
      },
    ],
    title: 'Serial File Transfer',
    date: 'Nov 2026',
    month: '2026-11',
    summary:
      'A file transfer protocol that recovers from transmission errors over an RS-232 serial link.',
    technologies: ['C'],
    course: { name: 'Computer Networks', academicYear: '2026/27' },
    detail:
      'The sender splits files into packets. The receiver checks each frame, requests retransmission when necessary and reconstructs the file without writing duplicate data.',
    url: 'https://github.com/rteixeiraa/rc_project',
  },
  {
    id: 'tcp',
    contributions: [
      'Built a passive FTP client in C with separate TCP sockets for commands and file data.',
      'Parsed multiline replies, masked passwords in logs and displayed download progress.',
      'Configured Linux routing, Ethernet bridges, NAT and DNS across six network experiments.',
      'Used Wireshark to show how a second download cut the first flow from about 550 to 330 Mbit/s.',
    ],
    galleries: [
      {
        title: 'FTP and network analysis',
        screenshots: [
          {
            src: '/projects/tcp/download.png',
            caption:
              'Local passive FTP download with a byte-for-byte file comparison',
          },
          {
            src: '/projects/tcp/throughput.png',
            caption:
              'Wireshark throughput graph as a second download starts at 50 seconds',
          },
        ],
      },
    ],
    title: 'FTP Client & Network Analysis',
    date: 'Nov-Dec 2026',
    month: '2026-12',
    summary:
      'A command-line FTP client and six experiments on how traffic moves through a routed network.',
    technologies: ['C', 'Sockets'],
    course: { name: 'Computer Networks', academicYear: '2026/27' },
    detail:
      'The client downloads a file from an FTP URL. The lab experiments trace packets across switches and routers and compare TCP throughput for single and concurrent downloads.',
  },
]

// Use YYYY-MM, or YYYY when the month is unknown. Omit end for ongoing roles and studies.
type TimelineEntry = {
  start: string
  end?: string
}

const monthLabel = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
})

const formatDate = (date: string) =>
  date.length === 4 ? date : monthLabel.format(new Date(date))

const newestFirst = (a: TimelineEntry, b: TimelineEntry) =>
  b.start.localeCompare(a.start)

const dateRange = ({ start, end }: TimelineEntry, current = 'present') =>
  `${formatDate(start)} - ${end ? formatDate(end) : current}`

export type ExperienceItem = TimelineEntry & {
  role: string
  responsibilities: string
  cvResponsibilities?: string[]
  technologies?: string[]
  organizations: { name: string; logo?: string }[]
  context?: string
}

const roles: ExperienceItem[] = [
  {
    role: 'Technology Department Member',
    responsibilities:
      'Working on an environmental reporting platform for Quercus as a full-stack developer on a six-person team.',
    cvResponsibilities: [
      'Working on an environmental reporting platform for Quercus as a full-stack developer on a six-person team.',
      'Develop the layout of the administrative area using Next.js and TypeScript.',
      'Implement inside users authentication with BetterAuth and role-based access control with Prisma and PostgreSQL.',
    ],
    technologies: [
      'Next.js',
      'TypeScript',
      'OpenAPI',
      'Prisma',
      'PostgreSQL',
      'AWS S3',
      'Tailwind CSS',
      'Vitest',
      'Playwright',
    ],
    organizations: [{ name: 'JuniFEUP', logo: '/organizations/junifeup.png' }],
    start: '2026-10',
    context: 'Porto',
  },
  {
    role: 'Seasonal Lifeguard',
    responsibilities:
      'Supervise swimmers, enforce water-safety protocols, and coordinate emergency rescue response.',
    organizations: [
      {
        name: 'Associação Humanitária de Bombeiros Voluntários de Valadares',
        logo: '/organizations/bombeiros-valadares.webp',
      },
      {
        name: 'Instituto de Socorros a Náufragos',
        logo: '/organizations/isn.png',
      },
    ],
    start: '2025-06',
    context: 'Valadares',
  },
]

export const experience = roles.sort(newestFirst).map((item) => ({
  ...item,
  id: [
    item.start,
    item.role,
    ...item.organizations.map(({ name }) => name),
  ].join('/'),
  dates: dateRange(item),
  siteDates: dateRange(item, 'now'),
}))

type Study = TimelineEntry & {
  school: string
  logo?: string
  qualification: string
  expectedGraduation?: string
  average?: string
}

const studies: Study[] = [
  {
    school: 'Faculty of Engineering, University of Porto',
    logo: '/organizations/feup.webp',
    qualification: 'BSc in Informatics and Computing Engineering',
    start: '2024-09',
    expectedGraduation: 'Jun 2027',
    average: '16.03/20',
  },
  {
    school: 'Escola Secundária da Maia',
    qualification:
      'Science and Technologies with Chemistry and Informatics Applications',
    start: '2021',
    end: '2024',
  },
]

export const education = studies.sort(newestFirst).map((item) => ({
  ...item,
  dates: dateRange(item),
}))

type Award = TimelineEntry & {
  title: string
  issuer: string
  logo?: string
  ongoing?: boolean
}

const awards: Award[] = [
  {
    title: 'Cambridge C2 Proficiency in English · Grade B',
    issuer: 'Cambridge English',
    start: '2025',
  },
  {
    title: 'Gulbenkian Merit Scholarship',
    issuer: 'Fundação Calouste Gulbenkian',
    logo: '/organizations/gulbenkian.svg',
    start: '2024',
    ongoing: true,
  },
  {
    title: 'Lifeguard Certification',
    issuer: 'Instituto de Socorros a Náufragos',
    logo: '/organizations/isn.png',
    start: '2025',
    end: '2028',
  },
]

export const awardsAndCertifications = awards.sort(newestFirst).map((item) => ({
  ...item,
  dates: item.end || item.ongoing ? dateRange(item) : formatDate(item.start),
}))

export const academicMeritAwards = {
  title: 'Merit Awards for Academic Excellence',
  awards: [
    { school: 'Colégio Externato Imaculada Conceição', dates: '2016' },
    { school: 'Escola EB2/3 de Gueifães', dates: '2017 - 2021' },
    { school: 'Escola Secundária da Maia', dates: '2022, 2023, 2024' },
  ],
}
