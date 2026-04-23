import { useState, useEffect } from 'react'
import type { MusicProps } from '@/types'
import { extractYouTubeId } from '@/lib/youtube'
import { Music, X } from '@/components/ui/icons'

interface Props { props: MusicProps }

export function MusicWidget({ props }: Props) {
  const [open, setOpen] = useState(false)
  const [autoOpened, setAutoOpened] = useState(false)
  const videoId = extractYouTubeId(props.youtubeUrl)

  useEffect(() => {
    if (!props.autoplay || autoOpened) return
    const onInteract = () => { setOpen(true); setAutoOpened(true) }
    window.addEventListener('pointerdown', onInteract, { once: true })
    return () => window.removeEventListener('pointerdown', onInteract)
  }, [props.autoplay, autoOpened])

  if (!videoId) return null
  return (
    <>
      <button
        className={`tpl-music ${open ? 'playing' : ''}`}
        onClick={() => setOpen(true)}
        title={props.trackName}
        style={{ bottom: 84 }}
      >
        <Music size={16} />
      </button>
      {open && (
        <div className="yt-overlay" onClick={() => setOpen(false)}>
          <div className="yt-frame" onClick={(e) => e.stopPropagation()}>
            <button className="yt-close" onClick={() => setOpen(false)}><X size={16} /></button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
              title={props.trackName}
              frameBorder="0"
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
            <div className="yt-label">{props.trackName}</div>
          </div>
        </div>
      )}
    </>
  )
}
