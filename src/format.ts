export function formatVersion(raw: string | undefined | null): string {
  const value = (raw ?? '').trim().replace(/^v/, '')
  if (!value || value === 'dev') return 'dev'
  return `v${value}`
}
