import type { WidgetCatalogEntry } from '@/types'

export const WIDGET_CATALOG: Record<string, WidgetCatalogEntry> = {
  hero: {
    id: 'hero', label: 'Cover / Hero', tier: 'basic', icon: 'Layout',
    category: 'Header', isStructural: true,
    defaultProps: {
      preText: 'The wedding of', brideName: 'Amelia', groomName: 'Oliver',
      date: 'Saturday, 14 June 2026', welcomeImage: null, backgroundImage: null,
      overlay: 0, align: 'bottom-center', textColor: null, height: '100vh',
    },
  },
  heading: {
    id: 'heading', label: 'Heading', tier: 'basic', icon: 'Heading', category: 'Text',
    defaultProps: {
      label: 'Bismillahirrahmanirrahim', title: 'With joyful hearts',
      body: 'Together with their families, the bride and groom request the honor of your presence at the celebration of their wedding.',
      align: 'center', useImageBg: false, backgroundImage: null, textColor: null,
    },
  },
  datetime: {
    id: 'datetime', label: 'Date & Time', tier: 'basic', icon: 'Calendar', category: 'Details',
    defaultProps: {
      label: 'Save the date', date: 'Saturday, 14 June 2026',
      time: '4:00 PM — 9:00 PM', note: 'Reception to follow the ceremony',
      align: 'center', textColor: null,
    },
  },
  venue: {
    id: 'venue', label: 'Venue', tier: 'basic', icon: 'MapPin', category: 'Details',
    defaultProps: {
      label: 'The venue', name: 'The Glasshouse Gardens',
      address: '128 Orchid Lane, Kuala Lumpur 50480',
      note: 'Valet parking available at the main entrance.',
      align: 'center', textColor: null,
    },
  },
  programme: {
    id: 'programme', label: 'Programme', tier: 'basic', icon: 'List', category: 'Details',
    defaultProps: {
      label: 'Order of the day', title: 'Programme',
      items: [
        { time: '3:30 PM', title: 'Guest arrival', desc: 'Welcome drinks on the terrace' },
        { time: '4:00 PM', title: 'Akad nikah ceremony', desc: 'Solemnization' },
        { time: '5:30 PM', title: 'Cocktail hour', desc: 'Canapés & garden photos' },
        { time: '7:00 PM', title: 'Dinner reception', desc: 'Five-course dinner & speeches' },
        { time: '9:00 PM', title: 'First dance & send-off', desc: '' },
      ],
      align: 'center', textColor: null,
    },
  },
  map: {
    id: 'map', label: 'Map', tier: 'basic', icon: 'Map', category: 'Details',
    defaultProps: {
      label: 'Directions', title: 'Find your way',
      address: '128 Orchid Lane, Kuala Lumpur', lat: 3.1578, lng: 101.7117, textColor: null,
    },
  },
  messagewall: {
    id: 'messagewall', label: 'Guest Wishes', tier: 'basic', icon: 'MsgWall', category: 'Social',
    defaultProps: {
      label: 'Leave your wishes', title: 'Guest book',
      messages: [
        { name: 'Nadia & Faiz', text: 'Wishing you both a lifetime of love and laughter. Can\'t wait to celebrate!' },
        { name: 'Uncle Hamid', text: 'May Allah bless this beautiful union. So proud of you both.' },
        { name: 'Sarah', text: 'From first meeting to forever — what a beautiful journey. Congratulations!' },
      ],
      textColor: null,
    },
  },
  countdown: {
    id: 'countdown', label: 'Countdown', tier: 'basic', icon: 'Timer', category: 'Interactive',
    defaultProps: { label: 'The big day', targetDate: '2026-06-14T16:00', align: 'center', textColor: null },
  },
  gallery: {
    id: 'gallery', label: 'Gallery', tier: 'basic', icon: 'Image', category: 'Media',
    defaultProps: {
      label: 'Our story in pictures', title: 'Moments',
      photos: [null, null, null, null, null, null], textColor: null,
    },
  },
  music: {
    id: 'music', label: 'Music (YouTube)', tier: 'basic', icon: 'Music', category: 'Media',
    defaultProps: {
      youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      autoplay: false, trackName: 'Canon in D — Pachelbel',
    },
  },
  rsvp: {
    id: 'rsvp', label: 'RSVP Form', tier: 'basic', icon: 'Form', category: 'Interactive',
    defaultProps: {
      label: 'RSVP', title: 'Will you be there?', deadline: '31 May 2026',
      collectPax: true, collectMeal: true, textColor: null,
    },
  },
  gift: {
    id: 'gift', label: 'Gift / e-Angpow', tier: 'basic', icon: 'Gift', category: 'Interactive',
    defaultProps: {
      label: 'Your presence is our gift', title: 'With love & blessings',
      note: 'But if you\'d like to send something, our details are below.',
      accounts: [
        { bank: 'MAYBANK', number: '5644 7289 1234', name: 'Amelia Rahman' },
        { bank: 'CIMB', number: '8800 4411 2277', name: 'Oliver Chen' },
      ],
      textColor: null,
    },
  },
  menu: {
    id: 'menu', label: 'Bottom Menu', tier: 'basic', icon: 'Layout',
    category: 'Navigation', isStructural: true,
    defaultProps: {
      items: [
        { icon: 'Heading', label: 'Top', targetType: 'hero' },
        { icon: 'Calendar', label: 'Date', targetType: 'datetime' },
        { icon: 'List', label: 'Programme', targetType: 'programme' },
        { icon: 'Map', label: 'Venue', targetType: 'venue' },
        { icon: 'Gift', label: 'Gift', targetType: 'gift' },
      ],
    },
  },
}
