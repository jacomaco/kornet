import { writeFile } from 'node:fs/promises'

const placeId = '5162'
const placeUrl = `https://www.bokadirekt.se/places/kornets-halso-spa-${placeId}`
const endpoint = new URL('/api/reviews/v2/list', placeUrl)
endpoint.search = new URLSearchParams({
  placeId, page: '1', limit: '50', isMpReviews: 'true', hasMessage: 'true', rating: '0', timeFilter: 'forever',
})

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error(`Bokadirekt: HTTP ${response.status} for ${url}`)
  return response
}

const html = await (await get(placeUrl)).text()
const summary = [...html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map(([, json]) => JSON.parse(json))
  .find((entry) => entry['@type'] === 'LocalBusiness')?.aggregateRating

if (!Number.isInteger(summary?.reviewCount) || !Number.isFinite(summary.ratingValue)) {
  throw new Error('Bokadirekt: aggregate rating missing')
}

const stockholmDate = new Intl.DateTimeFormat('sv-SE', { dateStyle: 'short', timeZone: 'Europe/Stockholm' })
const reviews = []
const seen = new Set()
let page = 1
let result

do {
  endpoint.searchParams.set('page', String(page++))
  result = await (await get(endpoint)).json()
  if (!Array.isArray(result.items) || !Number.isInteger(result.count)) {
    throw new Error('Bokadirekt: invalid review list')
  }
  for (const { id, createdAt, review } of result.items) {
    if (!id || seen.has(id)) throw new Error('Bokadirekt: missing or duplicate review ID')
    seen.add(id)
    if (review?.commentConsentedByReviewer !== true) continue

    const date = new Date(createdAt)
    const text = review.text?.trim()
    if (!text || createdAt == null || !Number.isFinite(date.getTime()) || ![1, 2, 3, 4, 5].includes(review.score)) {
      throw new Error(`Bokadirekt: incomplete review ${id}`)
    }
    reviews.push({ id, date: stockholmDate.format(date), rating: review.score, text })
  }
  if (result.nextPage && (result.nextPage.page !== page || seen.size >= result.count)) {
    throw new Error('Bokadirekt: invalid pagination')
  }
} while (result.nextPage)

if (seen.size !== result.count) throw new Error('Bokadirekt: incomplete review list')
reviews.sort((a, b) => b.date.localeCompare(a.date))
const snapshot = { url: `${placeUrl}#reviews`, rating: summary.ratingValue, ratingCount: summary.reviewCount, reviews }
await writeFile(new URL('../src/components/bokadirekt-reviews.json', import.meta.url), `${JSON.stringify(snapshot, null, 2)}\n`)
console.log(`Imported ${reviews.length} anonymous Bokadirekt reviews (${summary.reviewCount} total ratings).`)
