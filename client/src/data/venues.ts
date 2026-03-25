export interface Venue {
  id: string;
  name: string;
  block: string;
  blockColor: string;
  type: 'lab' | 'seminar_hall' | 'auditorium' | 'event_room';
  capacity: number;
  amenities: string[];
  description: string;
  image: string;
  floor: string;
}

export interface Block {
  id: string;
  name: string;
  shortName: string;
  color: string;
  gradient: string;
  description: string;
  venues: Venue[];
  icon: string;
}

export const blocks: Block[] = [
  {
    id: 'c-block',
    name: 'C Block',
    shortName: 'C',
    color: 'hsl(217, 91%, 60%)',
    gradient: 'linear-gradient(135deg, #3B82F6, #6366F1)',
    description: 'Home to advanced computer labs and a state-of-the-art seminar hall',
    icon: '💻',
    venues: [
      {
        id: 'c-gth1',
        name: 'GTH 1',
        block: 'C Block',
        blockColor: '#3B82F6',
        type: 'lab',
        capacity: 60,
        amenities: ['Projector', 'AC', 'Whiteboard', 'Computers', 'High-Speed WiFi'],
        description: 'A fully equipped computer lab with 60 workstations, perfect for workshops, coding bootcamps, and technical training sessions.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
        floor: 'Ground Floor',
      },
      {
        id: 'c-gth2',
        name: 'GTH 2',
        block: 'C Block',
        blockColor: '#3B82F6',
        type: 'lab',
        capacity: 60,
        amenities: ['Projector', 'AC', 'Whiteboard', 'Computers', 'Sound System'],
        description: 'Modern computer lab ideal for hackathons, programming competitions, and hands-on technical events.',
        image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80',
        floor: 'Ground Floor',
      },
      {
        id: 'c-seminar',
        name: 'Seminar Hall',
        block: 'C Block',
        blockColor: '#3B82F6',
        type: 'seminar_hall',
        capacity: 150,
        amenities: ['Projector', 'AC', 'Podium', 'Microphone', 'Sound System', 'Stage'],
        description: 'Spacious seminar hall with tiered seating, ideal for guest lectures, workshops, and departmental seminars.',
        image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80',
        floor: '1st Floor',
      },
    ],
  },
  {
    id: 'd-block',
    name: 'D Block',
    shortName: 'D',
    color: 'hsl(262, 83%, 65%)',
    gradient: 'linear-gradient(135deg, #8B5CF6, #A855F7)',
    description: 'Versatile event spaces for seminars, auditions, and multi-purpose activities',
    icon: '🎭',
    venues: [
      {
        id: 'd-seminar',
        name: 'Seminar Hall',
        block: 'D Block',
        blockColor: '#8B5CF6',
        type: 'seminar_hall',
        capacity: 200,
        amenities: ['Projector', 'AC', 'Podium', 'Microphone', 'Recording Setup', 'Stage'],
        description: 'The largest seminar hall in D Block, perfect for large-scale presentations, conferences, and academic events.',
        image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
        floor: '2nd Floor',
      },
      {
        id: 'd-room1',
        name: 'Event Room 1',
        block: 'D Block',
        blockColor: '#8B5CF6',
        type: 'event_room',
        capacity: 80,
        amenities: ['Projector', 'AC', 'Whiteboard', 'Sound System', 'Flexible Seating'],
        description: 'A multi-purpose event room perfect for auditions, club meetings, group discussions, and creative workshops.',
        image: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&q=80',
        floor: '1st Floor',
      },
      {
        id: 'd-room2',
        name: 'Event Room 2',
        block: 'D Block',
        blockColor: '#8B5CF6',
        type: 'event_room',
        capacity: 80,
        amenities: ['Projector', 'AC', 'Whiteboard', 'Sound System', 'Stage Setup'],
        description: 'Versatile room for cultural events, auditions, practice sessions, and informal gatherings.',
        image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=800&q=80',
        floor: '1st Floor',
      },
    ],
  },
  {
    id: 'e-block',
    name: 'E Block',
    shortName: 'E',
    color: 'hsl(172, 66%, 50%)',
    gradient: 'linear-gradient(135deg, #14B8A6, #06B6D4)',
    description: 'Dedicated seminar space for academic and extracurricular activities',
    icon: '📚',
    venues: [
      {
        id: 'e-seminar',
        name: 'Seminar Hall',
        block: 'E Block',
        blockColor: '#14B8A6',
        type: 'seminar_hall',
        capacity: 120,
        amenities: ['Projector', 'AC', 'Podium', 'Microphone', 'WiFi', 'Whiteboard'],
        description: 'Well-appointed seminar hall for academic presentations, research symposiums, and inter-departmental events.',
        image: 'https://images.unsplash.com/photo-1560439514-4e9645039924?w=800&q=80',
        floor: '1st Floor',
      },
    ],
  },
  {
    id: 'f-block',
    name: 'F Block',
    shortName: 'F',
    color: 'hsl(340, 82%, 60%)',
    gradient: 'linear-gradient(135deg, #EC4899, #F43F5E)',
    description: 'Houses the grand auditorium for major university events and celebrations',
    icon: '🎪',
    venues: [
      {
        id: 'f-auditorium',
        name: 'Auditorium',
        block: 'F Block',
        blockColor: '#EC4899',
        type: 'auditorium',
        capacity: 500,
        amenities: ['Advanced Projector', 'AC', 'Stage', 'Green Room', 'Professional Sound System', 'LED Lighting', 'Backstage Area', 'AV Control Room'],
        description: 'Grand auditorium with 500-seat capacity, professional-grade AV equipment, LED stage lighting, green room, and backstage facilities — perfect for cultural fests, convocations, and major university events.',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
        floor: 'Ground Floor',
      },
    ],
  },
];

export const allVenues: Venue[] = blocks.flatMap(b => b.venues);

export function getVenueById(id: string): Venue | undefined {
  return allVenues.find(v => v.id === id);
}

export function getBlockById(id: string): Block | undefined {
  return blocks.find(b => b.id === id);
}

export function getVenueTypeLabel(type: Venue['type']): string {
  switch (type) {
    case 'lab': return 'Computer Lab';
    case 'seminar_hall': return 'Seminar Hall';
    case 'auditorium': return 'Auditorium';
    case 'event_room': return 'Event Room';
    default: return type;
  }
}

export function getVenueTypeIcon(type: Venue['type']): string {
  switch (type) {
    case 'lab': return '🖥️';
    case 'seminar_hall': return '🎓';
    case 'auditorium': return '🎭';
    case 'event_room': return '🏠';
    default: return '📍';
  }
}
