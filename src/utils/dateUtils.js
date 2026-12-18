export const INDONESIAN_MONTHS = [
  'Januari',
  'Februari',
  'Maret',
  'April',
  'Mei',
  'Juni',
  'Juli',
  'Agustus',
  'September',
  'Oktober',
  'November',
  'Desember',
]

export function getTodayISO() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatIndonesianDate(dateStr) {
  if (!dateStr) return formatIndonesianDate(getTodayISO())
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr).trim())
  if (!isoMatch) return dateStr

  const year = Number(isoMatch[1])
  const monthIdx = Number(isoMatch[2]) - 1
  const day = Number(isoMatch[3])
  const monthName = INDONESIAN_MONTHS[monthIdx] || ''
  return `${day} ${monthName} ${year}`
}

export function parseBookingRange(timeRange) {
  if (!timeRange) return null
  const matches = String(timeRange).match(/\d{1,2}/g)
  if (!matches || matches.length < 3) return null
  const startHour = Number(matches[0])
  const endHour = Number(matches[2])
  if (Number.isNaN(startHour) || Number.isNaN(endHour)) return null
  return [startHour, endHour]
}

export function extractMonthYear(formattedDate) {
  if (!formattedDate) return ''
  const parts = String(formattedDate).trim().split(/\s+/)
  if (parts.length >= 3) {
    return `${parts[1]} ${parts[2]}`
  }
  return ''
}
