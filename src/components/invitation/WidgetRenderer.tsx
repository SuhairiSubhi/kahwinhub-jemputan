import type { Widget, WidgetType } from '@/types'
import { WIDGET_CATALOG } from '@/data/widget-catalog'
import { HeroWidget } from './widgets/HeroWidget'
import { HeadingWidget } from './widgets/HeadingWidget'
import { DateTimeWidget } from './widgets/DateTimeWidget'
import { VenueWidget } from './widgets/VenueWidget'
import { ProgrammeWidget } from './widgets/ProgrammeWidget'
import { MapWidget } from './widgets/MapWidget'
import { MessageWallWidget } from './widgets/MessageWallWidget'
import { CountdownWidget } from './widgets/CountdownWidget'
import { GalleryWidget } from './widgets/GalleryWidget'
import { MusicWidget } from './widgets/MusicWidget'
import { RsvpWidget } from './widgets/RsvpWidget'
import { GiftWidget } from './widgets/GiftWidget'
import { MenuWidget } from './widgets/MenuWidget'
import type {
  HeroProps, HeadingProps, DateTimeProps, VenueProps, ProgrammeProps,
  MapProps, MessageWallProps, CountdownProps, GalleryProps, MusicProps,
  RsvpProps, GiftProps, MenuProps,
} from '@/types'

interface Props {
  widget: Widget
  template: string
  allWidgets: Widget[]
}

export function WidgetRenderer({ widget, template, allWidgets }: Props) {
  const { type, props } = widget
  const icon = WIDGET_CATALOG[type]?.icon
  switch (type as WidgetType) {
    case 'hero': return <HeroWidget props={props as HeroProps} template={template} />
    case 'heading': return <HeadingWidget props={props as HeadingProps} template={template} icon={icon} />
    case 'datetime': return <DateTimeWidget props={props as DateTimeProps} template={template} icon={icon} />
    case 'venue': return <VenueWidget props={props as VenueProps} template={template} icon={icon} />
    case 'programme': return <ProgrammeWidget props={props as ProgrammeProps} template={template} icon={icon} />
    case 'map': return <MapWidget props={props as MapProps} template={template} icon={icon} />
    case 'messagewall': return <MessageWallWidget props={props as MessageWallProps} template={template} icon={icon} />
    case 'countdown': return <CountdownWidget props={props as CountdownProps} icon={icon} />
    case 'gallery': return <GalleryWidget props={props as GalleryProps} template={template} icon={icon} />
    case 'music': return <MusicWidget props={props as MusicProps} />
    case 'rsvp': return <RsvpWidget props={props as RsvpProps} template={template} icon={icon} />
    case 'gift': return <GiftWidget props={props as GiftProps} template={template} icon={icon} />
    case 'menu': return <MenuWidget props={props as MenuProps} allWidgets={allWidgets} />
    default: return null
  }
}
