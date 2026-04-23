export type WidgetType =
  | 'hero' | 'heading' | 'datetime' | 'venue' | 'programme' | 'map'
  | 'messagewall' | 'countdown' | 'gallery' | 'music' | 'rsvp' | 'gift' | 'menu'

export interface HeroProps {
  preText: string
  brideName: string
  groomName: string
  date: string
  welcomeImage: string | null
  backgroundImage: string | null
  overlay: number
  align: string
  textColor: string | null
  height: string
}

export interface HeadingProps {
  label: string
  title: string
  body: string
  align: string
  useImageBg: boolean
  backgroundImage: string | null
  textColor: string | null
}

export interface DateTimeProps {
  label: string
  date: string
  time: string
  note: string
  align: string
  textColor: string | null
}

export interface VenueProps {
  label: string
  name: string
  address: string
  note: string
  align: string
  textColor: string | null
}

export interface ProgrammeItem {
  time: string
  title: string
  desc: string
}

export interface ProgrammeProps {
  label: string
  title: string
  items: ProgrammeItem[]
  align: string
  textColor: string | null
}

export interface MapProps {
  label: string
  title: string
  address: string
  lat: number
  lng: number
  textColor: string | null
}

export interface GuestMessage {
  name: string
  text: string
}

export interface MessageWallProps {
  label: string
  title: string
  messages: GuestMessage[]
  textColor: string | null
}

export interface CountdownProps {
  label: string
  targetDate: string
  align: string
  textColor: string | null
}

export interface GalleryProps {
  label: string
  title: string
  photos: (string | null)[]
  textColor: string | null
}

export interface MusicProps {
  youtubeUrl: string
  autoplay: boolean
  trackName: string
}

export interface RsvpProps {
  label: string
  title: string
  deadline: string
  collectPax: boolean
  collectMeal: boolean
  textColor: string | null
}

export interface GiftAccount {
  bank: string
  number: string
  name: string
}

export interface GiftProps {
  label: string
  title: string
  note: string
  accounts: GiftAccount[]
  textColor: string | null
}

export interface MenuItem {
  icon: string
  label: string
  targetType: string
}

export interface MenuProps {
  items: MenuItem[]
}

export type WidgetProps =
  | HeroProps | HeadingProps | DateTimeProps | VenueProps | ProgrammeProps
  | MapProps | MessageWallProps | CountdownProps | GalleryProps | MusicProps
  | RsvpProps | GiftProps | MenuProps

export interface Widget {
  id: string
  type: WidgetType
  props: WidgetProps
}
