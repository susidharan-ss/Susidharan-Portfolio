/**
 * Lightweight real-user monitoring for Core Web Vitals (LCP, CLS, INP-ish, FCP, TTFB)
 * using PerformanceObserver (no dependency). Metrics are sent with sendBeacon to
 * VITE_VITALS_ENDPOINT when configured; otherwise they are logged in development only.
 */
type Metric = { name: string; value: number }

const endpoint = import.meta.env.VITE_VITALS_ENDPOINT as string | undefined

function report(m: Metric) {
  if (endpoint && navigator.sendBeacon) {
    navigator.sendBeacon(endpoint, JSON.stringify({ ...m, page: location.pathname }))
  } else if (import.meta.env.DEV) {
    console.debug(`[vitals] ${m.name}`, Math.round(m.value * 1000) / 1000)
  }
}

function observe(type: string, cb: (entries: PerformanceEntryList) => void) {
  try {
    new PerformanceObserver((list) => cb(list.getEntries())).observe({ type, buffered: true })
  } catch {
    /* entry type unsupported */
  }
}

export function reportWebVitals() {
  if (typeof PerformanceObserver === 'undefined') return
  let lcp = 0
  let cls = 0
  let inp = 0
  observe('largest-contentful-paint', (e) => { lcp = e[e.length - 1].startTime })
  observe('layout-shift', (e) => {
    for (const s of e as (PerformanceEntry & { value: number; hadRecentInput: boolean })[]) if (!s.hadRecentInput) cls += s.value
  })
  observe('event', (e) => {
    for (const x of e) if (x.duration > inp) inp = x.duration
  })
  observe('paint', (e) => {
    for (const x of e) if (x.name === 'first-contentful-paint') report({ name: 'FCP', value: x.startTime })
  })
  const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
  if (nav) report({ name: 'TTFB', value: nav.responseStart })
  // Final values are reported when the page is hidden.
  addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'hidden') return
    if (lcp) report({ name: 'LCP', value: lcp })
    report({ name: 'CLS', value: cls })
    if (inp) report({ name: 'INP', value: inp })
  }, { once: true })
}
