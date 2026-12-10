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
const firstReviews = [featuredReview, ...importedReviews.slice(0, 2)]
const moreReviews = [...importedReviews.slice(2), ...otherDirectReviews]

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

function Reviews() {
  const today = useToday()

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

        <ReviewGrid reviews={firstReviews} today={today} />
        <details className="reviews-more">
          <summary>Fler omdömen</summary>
          <ReviewGrid reviews={moreReviews} today={today} />
        </details>
      </div>
    </section>
  )
}

export default Reviews
