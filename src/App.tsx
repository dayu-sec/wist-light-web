import { useEffect, useState } from 'react'
import { fetchHealth, type Health } from './api'
import { formatVersion } from './format'

export function App() {
  const [health, setHealth] = useState<Health | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let alive = true
    fetchHealth()
      .then((value) => {
        if (alive) setHealth(value)
      })
      .catch((err: unknown) => {
        if (alive) setError(err instanceof Error ? err.message : String(err))
      })
    return () => {
      alive = false
    }
  }, [])

  return (
    <main className="shell">
      <header className="header">
        <h1>Wist Light 灯塔</h1>
        <span className="version">{formatVersion(__APP_VERSION__)}</span>
      </header>
      <section className="card">
        <h2>控制面状态</h2>
        {error ? <p className="error">{error}</p> : null}
        {health ? (
          <dl>
            <div>
              <dt>状态</dt>
              <dd>{health.status}</dd>
            </div>
            <div>
              <dt>Vantage</dt>
              <dd>{health.vantage_id}</dd>
            </div>
            <div>
              <dt>控制面版本</dt>
              <dd>{formatVersion(health.version)}</dd>
            </div>
          </dl>
        ) : error ? null : (
          <p>正在读取…</p>
        )}
      </section>
    </main>
  )
}
