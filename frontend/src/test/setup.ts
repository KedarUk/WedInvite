import '@testing-library/jest-dom/vitest'

class TestIntersectionObserver {
  root: Element | Document | null = null
  rootMargin = '0px'
  thresholds: number[] = []
  constructor(_callback: IntersectionObserverCallback) {}
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords(): IntersectionObserverEntry[] { return [] }
}

Object.defineProperty(globalThis, 'IntersectionObserver', { value: TestIntersectionObserver, configurable: true })
