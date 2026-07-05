/**
 * Comms Calendar calculation engine — pure functions, no Discord.js.
 */

import { SignificantDay, UpcomingSignificantDay } from './types'

function isLeapYear (year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0
}

/**
 * Resolve each configured day to its next occurrence on/after `today` (UTC calendar dates,
 * rolling to next year if this year's occurrence has passed), and return those falling
 * within `windowDays` days from today (inclusive on both ends), sorted soonest-first.
 */
export function getUpcomingSignificantDays (
  today: Date,
  days: SignificantDay[],
  windowDays: number
): UpcomingSignificantDay[] {
  const todayMidnight = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate())
  const windowEndMs = todayMidnight + windowDays * 86_400_000

  const results: UpcomingSignificantDay[] = []
  for (const day of days) {
    let year = today.getUTCFullYear()
    let candidateMs = Date.UTC(year, day.month - 1, day.day)
    if (candidateMs < todayMidnight) {
      year += 1
      candidateMs = Date.UTC(year, day.month - 1, day.day)
    }

    // Feb 29 only exists in leap years — Date.UTC would otherwise silently overflow
    // into March 1 of a non-leap year. Skip rather than resolve to a wrong date.
    const isFeb29 = day.month === 2 && day.day === 29
    if (isFeb29 && !isLeapYear(year)) continue

    if (candidateMs <= windowEndMs) {
      results.push({ day, date: new Date(candidateMs) })
    }
  }

  results.sort((a, b) => a.date.getTime() - b.date.getTime())
  return results
}
