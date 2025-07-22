export const formatNumber = (number, decimals = 2) => {
  if (typeof number !== "number") return "0"

  return number.toFixed(decimals)
}

export const formatWeight = (weight, unit) => {
  return `${formatNumber(weight)} ${unit}`
}

export const formatPercentage = (value, total) => {
  if (total === 0) return "0%"

  return `${Math.round((value / total) * 100)}%`
}
