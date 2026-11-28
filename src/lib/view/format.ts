/* Display formats for the public site. Dates are always shown in UK time, whatever the server's zone. */

const ZONE = 'Europe/London'
// Fixed three-letter months: en-GB's Intl short month is "Sept", which does not match the rest of the site.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function ukParts(value: string | Date): { day: number; month: string; year: number } {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: ZONE, day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(new Date(value))
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  return { day: get('day'), month: MONTHS[get('month') - 1], year: get('year') }
}

/** "1 Mar" in UK time. */
export function dayMonth(value: string | Date): string {
  const { day, month } = ukParts(value)
  return `${day} ${month}`
}

/** "1 Mar 2027" in UK time. */
export function dayMonthYear(value: string | Date): string {
  const { day, month, year } = ukParts(value)
  return `${day} ${month} ${year}`
}

/** Pence to pounds: 149500 → "£1,495", 4550 → "£45.50". */
export function poundsFromPence(pence: number): string {
  const whole = pence % 100 === 0
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(pence / 100)
}

/** Machine date for `<time dateTime>`. */
export const isoDate = (value: string | Date): string => new Date(value).toISOString()
