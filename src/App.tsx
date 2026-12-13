import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

const EVENT_DATE = new Date('2026-12-19T09:00:00')
const CHURCH_MAP = 'https://maps.app.goo.gl/DVFfeLg4G2RBXyf2A'
const RECEPTION_MAP = 'https://maps.app.goo.gl/2ApQ5V1CczPgD3LK9'
const BACKGROUND_MUSIC = '/music/bundle-of-joy.mp3'

function getTimeLeft() {
  const distance = Math.max(EVENT_DATE.getTime() - Date.now(), 0)
  return {
    Days: Math.floor(distance / 86_400_000),
    Hours: Math.floor((distance / 3_600_000) % 24),
    Minutes: Math.floor((distance / 60_000) % 60),
    Seconds: Math.floor((distance / 1_000) % 60),
  }
}

function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0c.5 8.1 3.4 11 12 12-8.6 1-11.5 3.9-12 12-.5-8.1-3.4-11-12-12C8.6 11 11.5 8.1 12 0Z" fill="currentColor" />
    </svg>
  )
}

function Cross({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 30 42" fill="none" aria-hidden="true">
      <path d="M15 1v40M3 13h24" stroke="currentColor" strokeWidth="1.3" />
      <path d="M15 5c-2 5-5 8-10 9 5 1 8 4 10 9 2-5 5-8 10-9-5-1-8-4-10-9Z" fill="currentColor" opacity=".1" />
    </svg>
  )
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Pin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="10" r="2.5" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )
}

function MusicIcon({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 18V6l10-2v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
      {!active && <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  )
}

function Bow({ className = '' }: { className?: string }) {
  return (
    <div className={`satin-bow ${className}`} aria-hidden="true">
      <span className="bow-loop bow-loop-left" />
      <span className="bow-loop bow-loop-right" />
      <span className="bow-knot" />
      <span className="bow-tail bow-tail-left" />
      <span className="bow-tail bow-tail-right" />
    </div>
  )
}

function Cloud({ className = '' }: { className?: string }) {
  return <div className={`cloud ${className}`} aria-hidden="true"><i /><i /><i /></div>
}

function Pearls({ className = '' }: { className?: string }) {
  return (
    <div className={`pearls ${className}`} aria-hidden="true">
      {Array.from({ length: 12 }).map((_, index) => <i key={index} />)}
    </div>
  )
}

function Flourish() {
  return <div className="flourish" aria-hidden="true"><span /><Sparkle /><span /></div>
}



function PhotoPlaceholder({
  label,
  shape = 'rectangle',
  className = '',
  bow = false,
  image = '/images/4x6.JPG',
  onPhotoClick,
}: {
  label: string
  shape?: 'oval' | 'rectangle' | 'cloud'
  className?: string
  bow?: boolean
  image?: string
  onPhotoClick?: (src: string, label: string) => void
}) {
  return (
    <div className={`photo-frame photo-${shape} ${className}`}>
      <div className="photo-mat">
        <div className="photo-placeholder">
          <button
            type="button"
            className="photo-preview-trigger"
            onClick={() => onPhotoClick?.(image, label)}
            aria-label={`Preview ${label}`}
          >
            <img src={image} alt={label} loading="lazy" />
          </button>
        </div>
      </div>

      {bow && <Bow className="frame-bow" />}

      <span className="frame-flower flower-one">✦</span>
      <span className="frame-flower flower-two">✦</span>
    </div>
  )
}

function ChapterHeading({ eyebrow, children }: { eyebrow: string; children: ReactNode }) {
  return (
    <header className="chapter-heading reveal">
      <span>{eyebrow}</span>
      <h2>{children}</h2>
      <Flourish />
    </header>
  )
}

function PageFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`page-frame ${className}`}>
      <i className="frame-corner corner-tl" />
      <i className="frame-corner corner-tr" />
      <i className="frame-corner corner-bl" />
      <i className="frame-corner corner-br" />
      {children}
    </div>
  )
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft)
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [selectedPhoto, setSelectedPhoto] = useState<{
    src: string
    label: string
  } | null>(null)

  const audioRef = useRef<HTMLAudioElement | null>(null)

  // COUNTDOWN
  useEffect(() => {
    const interval = window.setInterval(
      () => setTimeLeft(getTimeLeft()),
      1000
    )

    return () => window.clearInterval(interval)
  }, [])

  // REVEAL ANIMATIONS
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        }),
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach((node) => {
      observer.observe(node)
    })

    return () => observer.disconnect()
  }, [])

  // BACKGROUND MUSIC INITIALIZATION
useEffect(() => {
  const audio = new Audio(BACKGROUND_MUSIC)
  audio.loop = true
  audio.volume = 0.5
  audioRef.current = audio

  return () => {
    audio.pause()
    audio.src = ''
    audioRef.current = null
  }
}, [])

// START MUSIC ON FIRST USER INTERACTION
useEffect(() => {
  let musicStarted = false

  const startMusic = async () => {
    const audio = audioRef.current

    if (!audio || musicStarted) return

    try {
      await audio.play()
      musicStarted = true
      setMusicOn(true)

      window.removeEventListener('click', startMusic)
      window.removeEventListener('scroll', startMusic)
      window.removeEventListener('touchstart', startMusic)
      window.removeEventListener('keydown', startMusic)
    } catch (error) {
      console.log('Waiting for user interaction:', error)
    }
  }

  window.addEventListener('click', startMusic)
  window.addEventListener('scroll', startMusic, { passive: true })
  window.addEventListener('touchstart', startMusic, { passive: true })
  window.addEventListener('keydown', startMusic)

  return () => {
    window.removeEventListener('click', startMusic)
    window.removeEventListener('scroll', startMusic)
    window.removeEventListener('touchstart', startMusic)
    window.removeEventListener('keydown', startMusic)
  }
}, [])

  // MUSIC PLAY / PAUSE
  const toggleMusic = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (musicOn) {
      audio.pause()
      setMusicOn(false)
    } else {
      try {
        await audio.play()
        setMusicOn(true)
      } catch (error) {
        console.error('Unable to play music:', error)
        setMusicOn(false)
      }
    }
  }

  // OPEN INVITATION
  const openInvitation = () => {
    setOpened(true)

    window.setTimeout(() => {
      document
        .querySelector('#introduction')
        ?.scrollIntoView({ behavior: 'smooth' })
    }, 450)
  }

  return (
  <main className={opened ? 'invitation-open' : ''}>

    {/* PHOTO PREVIEW OVERLAY */}
    {selectedPhoto && (
      <div
        className="photo-lightbox"
        onClick={() => setSelectedPhoto(null)}
        role="presentation"
      >
        <div
          className="photo-lightbox-content"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.label}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="photo-lightbox-close"
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Close preview"
          >
            ×
          </button>

          <img
            src={selectedPhoto.src}
            alt={selectedPhoto.label}
            className="photo-lightbox-image"
          />

          <p className="photo-lightbox-caption">
            {selectedPhoto.label}
          </p>

          <a
            href={selectedPhoto.src}
            download={selectedPhoto.src.split('/').pop()}
            className="photo-download-button"
          >
            ↓ Download Photo
          </a>
        </div>
      </div>
    )}

    {/* MUSIC BUTTON */}
    <button
      className={`music-button ${musicOn ? 'playing' : ''}`}
      onClick={toggleMusic}
      type="button"
      aria-label={musicOn ? 'Turn music off' : 'Turn music on'}
    >
      <MusicIcon active={musicOn} />
      <span>{musicOn ? 'Music on' : 'Music off'}</span>
    </button>

      <section className="chapter opening-chapter" id="opening">
        <div className="gingham" />
        <Cloud className="opening-cloud cloud-left" />
        <Cloud className="opening-cloud cloud-right" />
        <Pearls className="opening-pearls" />
        <Sparkle className="floating-sparkle sparkle-one" />
        <Sparkle className="floating-sparkle sparkle-two" />
        <Bow className="hero-bow" />

        <PageFrame className="opening-card">
          <div className="opening-copy">
            <Cross className="tiny-cross" />
            <p className="handwritten">A celebration of faith & love</p>
            <h1>You&apos;re<br /><em>Invited!</em></h1>
            <Flourish />
            <p className="opening-subtitle">To a beautiful celebration<br />of faith and love</p>
            <button className="ribbon-button" type="button" onClick={openInvitation}>
              <span>Open Invitation</span><Arrow />
            </button>
          </div>
        </PageFrame>
        <div className="scroll-note">A little blessing awaits <i /></div>
      </section>

      <section className="chapter introduction-chapter" id="introduction">
        <div className="watercolor-cloud cloud-wash-one" />
        <div className="watercolor-cloud cloud-wash-two" />
        <Bow className="chapter-bow bow-top-right" />
        <Sparkle className="floating-sparkle intro-sparkle" />
        <div className="intro-grid invitation-width">
          <div className="intro-copy reveal">
            <span className="section-number">01 · Our Little Blessing</span>
            <p className="handwritten">Introducing</p>
            <h2>Our Little<br />Blessing</h2>
            <Flourish />
            <h3>Christom Zane<br /><small>A. Rapliza</small></h3>
            <p className="bible-verse">
  “For this child I prayed, and the Lord has granted me my petition that I made to him.”
  <span>— 1 Samuel 1:27</span>
</p>
          </div>
          <div className="intro-photo reveal">
            <PhotoPlaceholder
  label="Christom Zane"
  shape="oval"
  bow
  image="/images/4x6.JPG"
/>
            <Pearls className="photo-pearls" />
          </div>
        </div>
      </section>

      <section className="chapter invitation-chapter">
        <div className="gingham gingham-soft" />
        <Cloud className="invitation-cloud invitation-cloud-one" />
        <Cloud className="invitation-cloud invitation-cloud-two" />
        <Bow className="chapter-bow invite-bow" />
        <div className="formal-card reveal">
          <PageFrame>
            <Cross className="formal-cross" />
            <p className="handwritten">With grateful hearts</p>
            <p className="formal-message">With hearts full of love and gratitude, we joyfully invite you to celebrate the Christening of our precious little blessing.</p>
            <span className="small-caps">The Christening of</span>
            <h2>Christom Zane<br /><small>A. Rapliza</small></h2>
            <Flourish />
            <div className="formal-date">
              <span><b>19</b>December</span>
              <i />
              <span><b>2026</b>Saturday</span>
              <i />
              <span><b>9:00</b>in the morning</span>
            </div>
          </PageFrame>
        </div>
      </section>

      <section className="chapter details-chapter">
        <Bow className="chapter-bow details-bow" />
        <ChapterHeading eyebrow="Save the date">Where We&apos;ll Celebrate</ChapterHeading>
        <div className="details-grid invitation-width">
          <article className="detail-card reveal">
            <div className="card-gingham" />
            <Bow className="card-bow" />
            <div className="detail-inner">
              <Cross className="detail-symbol" />
              <span className="small-caps">The Sacrament</span>
              <h3>Redemptorist Church</h3>
              <Flourish />
              <p className="detail-date"><strong>December 19, 2026</strong><span>9:00 AM</span></p>
              <p className="detail-place">Church Ceremony</p>
              <a href={CHURCH_MAP} target="_blank" rel="noreferrer"><Pin />View Church Location<Arrow /></a>
            </div>
          </article>
          <article className="detail-card reveal">
            <div className="card-gingham" />
            <Bow className="card-bow" />
            <div className="detail-inner">
              <Sparkle className="detail-symbol" />
              <span className="small-caps">After the ceremony</span>
              <h3>8th Cafe & Events</h3>
              <Flourish />
              <p className="detail-date"><strong>December 19, 2026</strong><span>1:00 PM</span></p>
              <p className="detail-place">Reception / Event Place</p>
              <a href={RECEPTION_MAP} target="_blank" rel="noreferrer"><Pin />View Reception Location<Arrow /></a>
            </div>
          </article>
        </div>
      </section>

      <section className="chapter dress-chapter">
        <div className="gingham gingham-side" />
        <Bow className="chapter-bow dress-bow" />
        <div className="dress-layout invitation-width">
          <div className="dress-copy reveal">
            <span className="section-number">02 · Dress Palette</span>
            <p className="handwritten">Dress with us</p>
            <h2>A Touch<br />of <em>Nude</em></h2>
            <p>We kindly invite our guests to wear shades of nude for this special celebration.</p>
          </div>
          <div className="palette-card reveal">
            <span className="palette-ribbon">Suggested shades</span>
            <div className="circle-swatches">
              {[
                ['#eee5d4', 'Cream'], ['#cdbba6', 'Beige'], ['#d8c8aa', 'Sand'],
                ['#a99685', 'Taupe'], ['#d7c4a3', 'Champagne'], ['#927562', 'Mocha'],
              ].map(([color, name], index) => (
                <div className="circle-swatch" key={name} style={{ '--color': color, '--delay': `${index * 90}ms` } as CSSProperties}>
                  <i /><span>{name}</span>
                </div>
              ))}
            </div>
            <div className="line-flower">✦ · ✦ · ✦</div>
          </div>
        </div>
      </section>

      <section className="chapter gift-chapter">
        <Cloud className="gift-cloud gift-cloud-one" />
        <Cloud className="gift-cloud gift-cloud-two" />
        <ChapterHeading eyebrow="Your love is more than enough">A Little Gift, A Lot of Love</ChapterHeading>
        <div className="gift-layout invitation-width">
          <div className="gift-illustration reveal" aria-hidden="true">
            <div className="gift-box gift-large"><i /><Bow /></div>
            <div className="gift-box gift-small"><i /><Bow /></div>
            <Sparkle className="gift-sparkle" />
          </div>
          <div className="gift-note reveal">
  <Bow className="note-bow" />

  <p className="handwritten">Gift guide</p>

  <p className="editable-note">
    Gifts are never expected, but if you wish to give something,
    ANYTHING you choose with love will surely be appreciated.
    Your presence is what matters most!
  </p>
</div>
        </div>
      </section>

      <section className="chapter reminders-chapter">
  <div className="gingham gingham-soft" />
  <Bow className="chapter-bow reminders-bow" />

  <div className="reminder-card invitation-width reveal">
    <ChapterHeading eyebrow="Before we celebrate">
      A Little Love, A Little Care
    </ChapterHeading>

    <div className="reminder-list">

      <div>
        <span className="reminder-icon">👏</span>
        <p>
          <b>Please sanitize your hands</b>
          Kindly sanitize your hands before holding the baby.
        </p>
      </div>

      <div>
        <span className="reminder-icon">😷</span>
        <p>
          <b>Wear a face mask if unwell</b>
          Kindly wear a face mask if you are feeling unwell.
        </p>
      </div>

      <div>
        <span className="reminder-icon">😄</span>
        <p>
          <b>Bring your warmest smile</b>
          Most importantly, come and celebrate this special day with us!
        </p>
      </div>

    </div>

    <p className="handwritten reminder-note">
  Thank you for your understanding and for helping us protect our little blessing. 💙
</p>

  </div>
</section>

      <section className="chapter gallery-chapter">
        <ChapterHeading eyebrow="Precious little moments">Our Baby&apos;s Gallery</ChapterHeading>
        <p className="gallery-intro reveal">A place for the memories we hold closest to our hearts.</p>
        


<div className="gallery-grid invitation-width">
  <PhotoPlaceholder
    label="Baby Photo 1"
    shape="oval"
    className="gallery-featured reveal"
    bow
    image="/images/baby-1.JPG"
    onPhotoClick={(src, label) => setSelectedPhoto({ src, label })}
  />

  <PhotoPlaceholder
    label="Baby Photo 2"
    shape="rectangle"
    className="gallery-small gallery-second reveal"
    image="/images/baby-2.JPG"
    onPhotoClick={(src, label) => setSelectedPhoto({ src, label })}
  />

  <PhotoPlaceholder
    label="Baby Photo 3"
    shape="cloud"
    className="gallery-small gallery-third reveal"
    image="/images/baby-3.JPG"
    onPhotoClick={(src, label) => setSelectedPhoto({ src, label })}
  />

  <PhotoPlaceholder
    label="Baby Photo 4"
    shape="rectangle"
    className="gallery-fourth reveal"
    bow
    image="/images/baby-4.JPG"
    onPhotoClick={(src, label) => setSelectedPhoto({ src, label })}
  />
</div>
</section>


      <section className="chapter countdown-chapter">
        <div className="gingham gingham-fade" />
        <Cloud className="count-cloud count-cloud-one" />
        <Cloud className="count-cloud count-cloud-two" />
        <Bow className="chapter-bow count-bow" />
        <ChapterHeading eyebrow="Save the date">Counting Down to the Special Day</ChapterHeading>
        <p className="count-date reveal">December 19, 2026 · 9:00 AM</p>
        <div className="countdown reveal" aria-live="polite">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div className="count-unit" key={label}>
              <div><span>{String(value).padStart(2, '0')}</span></div>
              <small>{label}</small>
            </div>
          ))}
        </div>
        <p className="count-script handwritten reveal">Until this beautiful beginning</p>
      </section>

      <section className="chapter closing-chapter">
        <div className="gingham gingham-soft" />
        <Cloud className="closing-cloud closing-cloud-one" />
        <Cloud className="closing-cloud closing-cloud-two" />
        <Bow className="closing-bow" />
        <Sparkle className="floating-sparkle closing-sparkle-one" />
        <Sparkle className="floating-sparkle closing-sparkle-two" />
        <div className="closing-layout invitation-width">
          <PhotoPlaceholder
  label="Christom Zane"
  shape="oval"
  className="closing-photo reveal"
  image="/images/4x6.JPG"
/>
          <div className="closing-copy reveal">
            <Cross className="tiny-cross" />
            <p className="handwritten">See you soon!</p>
            <h2>See You on My<br /><em>Special Day!</em></h2>
            <Flourish />
            <p>Thank you for being part of this beautiful beginning. Your presence, love, and prayers mean so much to our family.</p>
            <div className="sign-off"><span>With Love,</span><strong>The Rapliza & Abenoja Family</strong></div>
          </div>
        </div>
        <footer>© badweeds    | Christom Zane&apos;s Christening <Sparkle /> December 19, 2026</footer>
      </section>
    </main>
  )
}
