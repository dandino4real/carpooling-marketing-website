export interface Discussion {
  id: string;
  title: string;
  author: string;
  authorAvatar: string;
  replies: number;
  timeAgo: string;
  isPinned?: boolean;
}

export interface Contributor {
  name: string;
  avatar: string;
  role: string;
}

export interface Hub {
  id: string;
  title: string;
  desc: string;
  icon: string;
  image: string;
  meta: string;
  discussions: Discussion[];
  contributors: Contributor[];
}

export const HUBS: Hub[] = [
  {
    id: 'riders',
    title: 'Rider Forum',
    desc: 'Connect with other commuters, share route tips, and coordinate recurring daily carpools across state lines.',
    icon: '👥',
    image: '/images/community_passengers_1782077104850.png',
    meta: '12.4K Active Members',
    discussions: [
      { id: '1', title: 'Best route from Lagos Mainland to Island during rush hour?', author: 'Chinedu O.', authorAvatar: 'CO', replies: 45, timeAgo: '2h ago', isPinned: true },
      { id: '2', title: 'Looking for a daily carpool from Yaba to Lekki', author: 'Aisha T.', authorAvatar: 'AT', replies: 12, timeAgo: '4h ago' },
      { id: '3', title: 'Review: My recent trip from Abuja to Kano', author: 'Emmanuel K.', authorAvatar: 'EK', replies: 8, timeAgo: '1d ago' },
      { id: '4', title: 'Safety tips for late night rides', author: 'Ngozi B.', authorAvatar: 'NB', replies: 124, timeAgo: '2d ago' },
    ],
    contributors: [
      { name: 'Sarah J.', avatar: 'SJ', role: 'Community Mod' },
      { name: 'Tunde M.', avatar: 'TM', role: 'Top Rider' },
      { name: 'Femi A.', avatar: 'FA', role: 'Route Expert' },
    ]
  },
  {
    id: 'drivers',
    title: 'Driver Network',
    desc: 'An exclusive verified space for drivers to discuss vehicle maintenance, route profitability, and safety updates.',
    icon: '🚗',
    image: '/images/community_drivers_1782077117006.png',
    meta: '4.2K Verified Drivers',
    discussions: [
      { id: '5', title: 'Maintenance: Trusted mechanics in Port Harcourt', author: 'David W.', authorAvatar: 'DW', replies: 32, timeAgo: '1h ago', isPinned: true },
      { id: '6', title: 'Maximizing earnings during the rainy season', author: 'Obinna C.', authorAvatar: 'OC', replies: 89, timeAgo: '3h ago' },
      { id: '7', title: 'New interstate toll updates', author: 'Musa I.', authorAvatar: 'MI', replies: 15, timeAgo: '5h ago' },
      { id: '8', title: 'Best fuel efficient cars for carpooling in 2026', author: 'Samson E.', authorAvatar: 'SE', replies: 210, timeAgo: '1d ago' },
    ],
    contributors: [
      { name: 'Captain P.', avatar: 'CP', role: 'Veteran Driver' },
      { name: 'Emeka U.', avatar: 'EU', role: 'Mechanic Guru' },
    ]
  },
  {
    id: 'safety',
    title: 'Safety Ambassadors',
    desc: 'A dedicated network of community volunteers helping us audit routes and maintain trust across the platform.',
    icon: '🛡️',
    image: '/images/community_safety_1782077128012.png',
    meta: '2.1K Ambassadors',
    discussions: [
      { id: '9', title: 'Monthly Safety Audit Report - September', author: 'Admin Team', authorAvatar: 'AD', replies: 12, timeAgo: '1d ago', isPinned: true },
      { id: '10', title: 'Protocol update: Verifying new riders', author: 'Grace L.', authorAvatar: 'GL', replies: 44, timeAgo: '2d ago' },
      { id: '11', title: 'SOS feature testing this weekend', author: 'Tech Ops', authorAvatar: 'TO', replies: 18, timeAgo: '3d ago' },
    ],
    contributors: [
      { name: 'Admin Team', avatar: 'AD', role: 'Staff' },
      { name: 'Grace L.', avatar: 'GL', role: 'Lead Ambassador' },
    ]
  },
  {
    id: 'campus',
    title: 'Campus Riders',
    desc: 'Specialized carpooling networks for Nigerian university students to share rides safely back home or to campus.',
    icon: '🎓',
    image: '/images/community_campus_1782077142469.png',
    meta: '45+ Universities',
    discussions: [
      { id: '12', title: 'Unilag to Ibadan - Friday evening convoy', author: 'Boluwatife', authorAvatar: 'BO', replies: 67, timeAgo: '30m ago', isPinned: true },
      { id: '13', title: 'OAU holiday carpool requests megathread', author: 'Student Rep', authorAvatar: 'SR', replies: 342, timeAgo: '5h ago' },
      { id: '14', title: 'Student discounts on long-distance trips?', author: 'Cynthia M.', authorAvatar: 'CM', replies: 24, timeAgo: '12h ago' },
    ],
    contributors: [
      { name: 'Student Rep', avatar: 'SR', role: 'Campus Lead' },
      { name: 'Boluwatife', avatar: 'BO', role: 'Active Rider' },
      { name: 'Cynthia M.', avatar: 'CM', role: 'Active Rider' },
    ]
  },
];
