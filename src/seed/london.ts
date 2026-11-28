const ZONE = 'Europe/London'

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: ZONE,
  hourCycle: 'h23',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
  second: 'numeric',
})

/** Minutes that UK time is ahead of UTC at the given instant (0 in winter, 60 in summer). */
export function londonOffsetMinutes(utcMs: number): number {
  const parts = formatter.formatToParts(new Date(utcMs))
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value)
  const asIfUtc = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'))
  return Math.round((asIfUtc - Math.floor(utcMs / 1000) * 1000) / 60000)
}

/**
 * Turns a UK wall-clock date and time (for example 2027-04-15 and 16:00) into the correct UTC instant,
 * whichever side of the clock change it falls on.
 */
export function londonToUtc(date: string, time: string): Date {
  const [year, month, day] = date.split('-').map(Number)
  const [hour, minute] = time.split(':').map(Number)
  const wall = Date.UTC(year, month - 1, day, hour, minute)
  const firstGuess = wall - londonOffsetMinutes(wall) * 60000
  return new Date(wall - londonOffsetMinutes(firstGuess) * 60000)
}
