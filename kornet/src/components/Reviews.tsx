import { useState, useEffect, useId } from 'react'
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
  id?: string
  name?: string
  age?: string
  rating: number
  date?: string
  text: string
  source: 'direct' | 'bokadirekt'
}

const directReviews: Review[] = [
  {
    name: 'Stefan',
    age: '70 år',
    rating: 5,
    text: 'Hej Sofia, Vill bara meddela dig att de nackproblem jag hade när jag var hos dig är borta sedan ett par veckor tillbaka. Känner att Redox Gold har en klar del i att porblemen är borta.',
    source: 'direct',
  },
  {
    name: 'Moa',
    age: '32 år',
    rating: 5,
    text: 'Jättebra massage',
    source: 'direct',
  },
  {
    name: 'Agnes',
    age: '43 år',
    rating: 5,
    text: 'Så skön ansiktsmassage och vilket resultat, bokar in nästa behandling snart igen',
    source: 'direct',
  },
  {
    name: 'Hirsto',
    age: '34 år',
    rating: 5,
    text: 'Helt underbart och magiskt',
    source: 'direct',
  },
  {
    name: 'Cecilia',
    age: '52 år',
    rating: 5,
    text: 'Den bästa fotmassagen jag varit på, helt fantastiskt',
    source: 'direct',
  },
  {
    name: 'Aneta',
    age: '46 år',
    rating: 5,
    text: 'Nu känner jag mig som nyfödd',
    source: 'direct',
  },
  {
    name: 'Kicki',
    age: '69 år',
    rating: 5,
    text: 'Fantastisk massage, en av de bästa',
    source: 'direct',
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

const importedReviews: Review[] = bokadirekt.reviews
  .filter((review) => review.rating >= 4)
  .map((review): Review => ({ ...review, source: 'bokadirekt' }))

const featuredReview =
  importedReviews.find((review) => review.rating === 5 && review.text.length >= 80)
  ?? importedReviews.find((review) => review.rating === 5)
  ?? importedReviews[0]
  ?? directReviews[0]

function interleave(first: Review[], second: Review[]) {
  const result: Review[] = []
  const length = Math.max(first.length, second.length)

  for (let index = 0; index < length; index += 1) {
    const firstReview = first[index]
    const secondReview = second[index]
    if (firstReview) result.push(firstReview)
    if (secondReview) result.push(secondReview)
  }

  return result
}

const wallReviews = featuredReview
  ? interleave(
      directReviews.filter((review) => review !== featuredReview),
      importedReviews.filter((review) => review !== featuredReview),
    )
  : [...directReviews, ...importedReviews]

const initialVisibleCount = 6
const reviewsPerPage = 6

function ExternalArrow() {
  return (
    <svg
      className="reviews-link-icon"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

function ReviewCard({ review, today }: { review: Review; today: string }) {
  return (
    <li className="review-card">
      <StarRating rating={review.rating} />
      <blockquote className="review-text">”{review.text}”</blockquote>
      <div className="review-author">
        {review.source === 'direct' ? (
          <span className="author-name">
            {review.name}
            {review.age && <span className="author-meta">, {review.age}</span>}
          </span>
        ) : (
          <span className="review-source">Bokadirekt</span>
        )}
        {review.date && (
          <time className="author-meta" dateTime={review.date} title={review.date}>
            {reviewAge(review.date, today)}
          </time>
        )}
      </div>
    </li>
  )
}

function FeaturedReview({ review, today }: { review: Review; today: string }) {
  return (
    <figure className="reviews-featured">
      <span className="reviews-featured-label">Utvalt omdöme</span>
      <div className="reviews-featured-mark" aria-hidden="true">“</div>
      <blockquote className="reviews-featured-text">{review.text}</blockquote>
      <figcaption className="reviews-featured-footer">
        {review.source === 'direct' ? (
          <span className="author-name">
            {review.name}
            {review.age && <span className="author-meta">, {review.age}</span>}
          </span>
        ) : (
          <span className="review-source">Bokadirekt</span>
        )}
        {review.date && (
          <time className="author-meta" dateTime={review.date} title={review.date}>
            {reviewAge(review.date, today)}
          </time>
        )}
        <StarRating rating={review.rating} />
      </figcaption>
    </figure>
  )
}

function Reviews() {
  const today = useToday()
  const [visibleCount, setVisibleCount] = useState(initialVisibleCount)

  if (!featuredReview) return null

  const visibleReviews = wallReviews.slice(0, visibleCount)
  const remaining = wallReviews.length - visibleReviews.length
  const totalReviews = wallReviews.length + 1

  return (
    <section id="reviews" className="reviews-section" aria-labelledby="reviews-heading">
      <div className="reviews-container">
        <h2 id="reviews-heading" className="section-heading reviews-heading">Vad mina kunder säger</h2>

        <div className="reviews-summary">
          <div className="reviews-score">
            <span className="rating-score">{numberFormat.format(bokadirekt.rating)}</span>
            <div className="reviews-score-details">
              <StarRating rating={bokadirekt.rating} />
              <span className="rating-count">
                Baserat på {numberFormat.format(bokadirekt.ratingCount)} betyg från Bokadirekt
              </span>
            </div>
          </div>
          <a
            className="reviews-link"
            href={bokadirekt.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Läs alla omdömen på Bokadirekt
            <ExternalArrow />
          </a>
        </div>

        <FeaturedReview review={featuredReview} today={today} />

        <ul id="reviews-wall" className="reviews-wall" role="list">
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id ?? review.name} review={review} today={today} />
          ))}
        </ul>

        <div className="reviews-actions">
          {remaining > 0 ? (
            <button
              type="button"
              className="btn btn-outline reviews-more"
              onClick={() => setVisibleCount((count) => Math.min(count + reviewsPerPage, wallReviews.length))}
              aria-controls="reviews-wall"
            >
              Visa fler omdömen{' '}
              <span className="reviews-more-count">({remaining} kvar)</span>
            </button>
          ) : (
            <a
              className="reviews-link reviews-link-bottom"
              href={bokadirekt.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Se alla {numberFormat.format(bokadirekt.ratingCount)} betyg på Bokadirekt
              <ExternalArrow />
            </a>
          )}
        </div>

        <p className="reviews-status" aria-live="polite">
          Visar {visibleReviews.length + 1} av {totalReviews} omdömen
        </p>
      </div>
    </section>
  )
}

export default Reviews
