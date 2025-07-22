export const formatDate = (date) => {
  if (!date) return ""

  const d = new Date(date)
  return d.toLocaleDateString("es-ES")
}

export const formatTime = (date) => {
  if (!date) return ""

  const d = new Date(date)
  return d.toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" })
}

export const formatDateTime = (date) => {
  if (!date) return ""

  return `${formatDate(date)} ${formatTime(date)}`
}
