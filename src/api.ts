export type Health = {
  status: string
  version: string
  vantage_id: string
}

export async function fetchHealth(): Promise<Health> {
  const response = await fetch('/healthz', { headers: { Accept: 'application/json' } })
  if (!response.ok) throw new Error(`控制面返回 ${response.status}`)
  return (await response.json()) as Health
}
