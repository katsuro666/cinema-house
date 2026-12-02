import { differenceInDays, format, isValid, parseISO } from 'date-fns'
import { ru } from 'date-fns/locale'

export const isPremiere = (date?: string | null) => {
  if (!date) return false

  const releaseDate = parseISO(date)
  if (!isValid(releaseDate)) return false

  const diffDays = differenceInDays(new Date(), releaseDate)

  // diff >= 0 означает, что дата релиза уже наступила (не в будущем)
  // diff <= TWO_WEEKS_MS означает, что с момента выхода прошло не больше 14 дней
  return diffDays >= 0 && diffDays <= 14
}

export const formattedReleaseDate = (date?: string | null, withYear = false) => {
  if (!date) return ''

  const parsedDate = parseISO(date)
  if (!isValid(parsedDate)) return ''

  const pattern = withYear ? 'd MMMM yyyy' : 'd MMMM'

  return format(parsedDate, pattern, { locale: ru })
}

export const formattedReleaseYear = (date?: string | null) => {
  if (!date) return ''

  const parsedDate = parseISO(date)
  if (!isValid(parsedDate)) return ''

  return format(parsedDate, 'yyyy')
}

export const formattedRuntime = (runtime?: number | null) => {
  if (!runtime) return ''

  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60

  if (!hours) return `${minutes} мин`
  if (!minutes) return `${hours} ч`

  return `${hours} ч ${minutes} мин`
}
