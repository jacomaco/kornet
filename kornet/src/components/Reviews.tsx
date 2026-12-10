import { useState, useEffect, useId, useRef } from 'react'
import bokadirekt from './bokadirekt-reviews.json'
import './styles/Reviews.css'

const Star = ({ fillPercentage }: { fillPercentage: number }) => {
  const gradientId = useId();

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="star-svg"
      style={{ color: '#B4A16A' }}
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop offset={`${fillPercentage}%`} stopColor="#B4A16A" />
          <stop offset={`${fillPercentage}%`} stopColor="transparent" />
        </linearGradient>
      </defs>
      <polygon
        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
        fill={`url(#${gradientId})`}
      />
    </svg>
  );
};

const StarRating = ({ rating }: { rating: number }) => {
  return (
    <div
      className="star-rating-wrapper"
      style={{ display: 'inline-flex', gap: '3px' }}
      role="img"
      aria-label={`${String(rating).replace('.', ',')} av 5 stjärnor`}
    >
      {[1, 2, 3, 4, 5].map((starValue) => {
        const diff = rating - (starValue - 1);
        let fillPercentage = 0;
        if (diff >= 1) {
          fillPercentage = 100;
        } else if (diff > 0) {
          fillPercentage = diff * 100;
        }
        return <Star key={starValue} fillPercentage={fillPercentage} />;
      })}
    </div>
  );
};

type Review = {
  name: string
  age?: string
  rating?: number
  date?: string
  text: string
}

const directReviews: Review[] = [
  {
    name: 'Stefan',
    age: '70 år',
    rating: 5,
    text: 'Hej Sofia, Vill bara meddela dig att de nackproblem jag hade när jag var hos dig är borta sedan ett par veckor tillbaka. Känner att Redox Gold har en klar del i att porblemen är borta.',
  },
  {
    name: 'Moa',
    age: '32 år',
    rating: 5,
    text: 'Jättebra massage'
  },
  {
    name: 'Agnes',
    age: '43 år',
    rating: 5,
    text: 'Så skön ansiktsmassage och vilket resultat, bokar in nästa behandling snart igen'
  },
  {
    name: 'Hirsto',
    age: '34 år',
    rating: 5,
    text: 'Helt underbart och magiskt'
  },
  {
    name: 'Cecilia',
    age: '52 år',
    rating: 5,
    text: 'Den bästa fotmassagen jag varit på, helt fantastiskt'
  },
  {
    name: 'Aneta',
    age: '46 år',
    rating: 5,
    text: 'Nu känner jag mig som nyfödd'
  },
  {
    name: 'Kicki',
    age: '69 år',
    rating: 5,
    text: 'Fantastisk massage, en av de bästa'
  }
]

const numberFormat = new Intl.NumberFormat('sv-SE')
const stockholmDate = new Intl.DateTimeFormat('sv-SE', {
  dateStyle: 'short',
  timeZone: 'Europe/Stockholm',
})
const relativeTime = new Intl.RelativeTimeFormat('sv-SE', { numeric: 'auto' })
const hour = 3_600_000
const day = 24 * hour

function useToday() {
  const [today, setToday] = useState(() => stockholmDate.format(Date.now()))

  useEffect(() => {
    // Stockholm's midnight always falls on a UTC hour boundary.
    const schedule = () => window.setTimeout(() => {
      setToday(stockholmDate.format(Date.now()))
      timer = schedule()
    }, hour - Date.now() % hour)
    let timer = schedule()
    return () => window.clearTimeout(timer)
  }, [])

  return today
}

function reviewAge(date: string, today: string) {
  // Both values are Stockholm calendar dates. UTC parsing keeps day counts independent of DST.
  const start = new Date(date)
  const end = new Date(today)
  const days = Math.max(0, (end.getTime() - start.getTime()) / day)
  const year = end.getUTCFullYear()
  const month = end.getUTCMonth()
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const anniversaryDay = Math.min(start.getUTCDate(), lastDay)
  const months = (year - start.getUTCFullYear()) * 12 + month - start.getUTCMonth()
    - Number(end.getUTCDate() < anniversaryDay)

  if (months >= 12) return relativeTime.format(-Math.floor(months / 12), 'year')
  if (months >= 1) return relativeTime.format(-months, 'month')
  if (days >= 7) return relativeTime.format(-Math.floor(days / 7), 'week')
  return relativeTime.format(-days, 'day')
}

const [featuredReview, ...otherDirectReviews] = directReviews
const importedReviews = bokadirekt.reviews
  .filter((review) => review.rating >= 4)
  .map((review) => ({ ...review, name: 'Kund på Bokadirekt' }))
const reviews = [featuredReview, ...importedReviews, ...otherDirectReviews]
const pageSize = 3
const pageCount = Math.ceil(reviews.length / pageSize)
const reducedMotion = '(prefers-reduced-motion: reduce)'

function ReviewCard({ review, today }: { review: Review; today: string }) {
  return (
    <li className="review-card">
      {review.rating !== undefined && <StarRating rating={review.rating} />}
      <blockquote className="review-text">”{review.text}”</blockquote>
      <div className="review-author">
        <span className="author-name">
          {review.name}
          {review.age && <span className="author-meta">, {review.age}</span>}
        </span>
        {review.date && (
          <time className="author-meta" dateTime={review.date} title={review.date}>
            {reviewAge(review.date, today)}
          </time>
        )}
      </div>
    </li>
  )
}

function ReviewGrid({ reviews, today }: { reviews: (Review & { id?: string })[]; today: string }) {
  return (
    <ul className="reviews-grid" role="list">
      {reviews.map((review) => <ReviewCard key={review.id ?? review.name} review={review} today={today} />)}
    </ul>
  )
}

const rotationInterval = 4_000

function Reviews() {
  const today = useToday()
  const [page, setPage] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const [isFocusWithin, setIsFocusWithin] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => window.matchMedia(reducedMotion).matches
  )
  const carousel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = carousel.current
    if (!element) return

    const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting))
    observer.observe(element)

    const motion = window.matchMedia(reducedMotion)
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches)
    }
    motion.addEventListener('change', handleMotionChange)

    return () => {
      observer.disconnect()
      motion.removeEventListener('change', handleMotionChange)
    }
  }, [])

  const isPaused = isHovered || isFocusWithin || !isVisible || prefersReducedMotion

  useEffect(() => {
    if (isPaused || pageCount < 2) return

    const timer = window.setTimeout(() => {
      setPage((current) => (current + 1) % pageCount)
    }, rotationInterval)

    return () => window.clearTimeout(timer)
  }, [isPaused, page])

  const navigate = (direction: number) => {
    setPage((current) => (current + direction + pageCount) % pageCount)
  }

  const start = Math.min(page * pageSize, Math.max(0, reviews.length - pageSize))

  return (
    <section id="reviews" className="reviews-section">
      <div className="reviews-container">
        <h2 className="reviews-heading">Vad mina kunder säger</h2>
        <div className="reviews-rating-summary">
          <span className="rating-score">{numberFormat.format(bokadirekt.rating)}</span>
          <StarRating rating={bokadirekt.rating} />
          <span className="rating-count">Baserat på {numberFormat.format(bokadirekt.ratingCount)} betyg från Bokadirekt</span>
          <a
            className="reviews-link"
            href={bokadirekt.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Läs alla omdömen på Bokadirekt
          </a>
        </div>

        <div
          ref={carousel}
          role="region"
          aria-roledescription="karusell"
          aria-label="Kundomdömen"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsFocusWithin(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setIsFocusWithin(false)
            }
          }}
        >
          <div className="reviews-controls">
            <button type="button" className="reviews-nav" onClick={() => navigate(-1)}>
              <svg
                className="reviews-nav-icon"
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
              Föregående
            </button>

            <div className="reviews-dots" role="group" aria-label="Välj sida">
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`reviews-dot${index === page ? ' is-active' : ''}`}
                  aria-label={`Gå till omdöme ${index + 1} av ${pageCount}`}
                  aria-current={index === page ? 'true' : undefined}
                  onClick={() => setPage(index)}
                />
              ))}
            </div>

            <button type="button" className="reviews-nav" onClick={() => navigate(1)}>
              Nästa
              <svg
                className="reviews-nav-icon"
                aria-hidden="true"
                focusable="false"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>

          <div
            role="group"
            aria-roledescription="omdömesgrupp"
            aria-label={`${page + 1} av ${pageCount}`}
          >
            <ReviewGrid reviews={reviews.slice(start, start + pageSize)} today={today} />
          </div>

          <p className="reviews-status" aria-live={isPaused ? 'polite' : 'off'}>
            Omdöme {page + 1} av {pageCount}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Reviews
