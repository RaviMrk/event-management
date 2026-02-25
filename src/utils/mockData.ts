import { EventItem } from '../models/Event';

/** Seed data: 8 events across various categories */
export const MOCK_EVENTS: EventItem[] = [
  {
    id: 'evt-001',
    title: 'React Native Workshop',
    description:
      'A hands-on workshop covering the fundamentals of React Native development. Build a real-world mobile app from scratch with guidance from experienced engineers.',
    date: '2026-03-15',
    time: '10:00 AM',
    venue: 'Tech Hub, San Francisco',
    category: 'Technology',
    capacity: 50,
    registeredCount: 32,
  },
  {
    id: 'evt-002',
    title: 'AI & Machine Learning Summit',
    description:
      'Explore the latest advancements in AI and ML. Hear from industry leaders about practical applications, ethical considerations, and future trends.',
    date: '2026-03-22',
    time: '9:00 AM',
    venue: 'Convention Center, Austin',
    category: 'Technology',
    capacity: 200,
    registeredCount: 145,
  },
  {
    id: 'evt-003',
    title: 'Startup Pitch Night',
    description:
      'Watch 10 promising startups pitch their ideas to a panel of investors. Network with founders and venture capitalists over drinks and appetizers.',
    date: '2026-04-02',
    time: '6:00 PM',
    venue: 'Innovation Lab, New York',
    category: 'Business',
    capacity: 100,
    registeredCount: 78,
  },
  {
    id: 'evt-004',
    title: 'Design Systems Conference',
    description:
      'Learn how leading companies build and maintain design systems at scale. Topics include component libraries, accessibility, and cross-platform consistency.',
    date: '2026-04-10',
    time: '9:30 AM',
    venue: 'Design Studio, Seattle',
    category: 'Design',
    capacity: 80,
    registeredCount: 55,
  },
  {
    id: 'evt-005',
    title: 'Cloud Architecture Bootcamp',
    description:
      'An intensive two-day bootcamp on modern cloud architecture patterns. Covers microservices, serverless, containerization, and infrastructure as code.',
    date: '2026-04-18',
    time: '8:00 AM',
    venue: 'Cloud Campus, Denver',
    category: 'Technology',
    capacity: 40,
    registeredCount: 38,
  },
  {
    id: 'evt-006',
    title: 'Product Management Meetup',
    description:
      'Monthly meetup for product managers to share experiences, discuss frameworks, and learn new techniques for building better products.',
    date: '2026-04-25',
    time: '7:00 PM',
    venue: 'Co-Work Space, Chicago',
    category: 'Business',
    capacity: 60,
    registeredCount: 22,
  },
  {
    id: 'evt-007',
    title: 'Open Source Hackathon',
    description:
      'A weekend-long hackathon focused on contributing to open source projects. All skill levels welcome. Mentors available to help newcomers get started.',
    date: '2026-05-03',
    time: '10:00 AM',
    venue: 'University Hall, Boston',
    category: 'Technology',
    capacity: 150,
    registeredCount: 89,
  },
  {
    id: 'evt-008',
    title: 'UX Research Workshop',
    description:
      'Practical workshop on conducting effective user research. Learn interview techniques, usability testing methods, and how to synthesize findings into actionable insights.',
    date: '2026-05-12',
    time: '1:00 PM',
    venue: 'Research Lab, Portland',
    category: 'Design',
    capacity: 30,
    registeredCount: 18,
  },
];
