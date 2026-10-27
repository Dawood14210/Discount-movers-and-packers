/**
 * Minimal browser environment for the DOM tests: jsdom + the handful of
 * browser APIs the app touches (matchMedia, IntersectionObserver,
 * scrollTo, ResizeObserver, URL.createObjectURL…).
 */
import { JSDOM } from 'jsdom'

export function createDom({ url = 'http://localhost/' } = {}) {
  const dom = new JSDOM('<!doctype html><html lang="en" dir="ltr"><head></head><body><div id="root"></div></body></html>', {
    url,
    pretendToBeVisual: true,
  })
  const { window } = dom

  // Globals React and the app expect.
  globalThis.window = window
  globalThis.document = window.document
  Object.defineProperty(globalThis, 'navigator', {
    value: window.navigator,
    configurable: true,
    writable: true,
  })
  globalThis.HTMLElement = window.HTMLElement
  globalThis.Node = window.Node
  globalThis.Event = window.Event
  globalThis.MouseEvent = window.MouseEvent
  globalThis.KeyboardEvent = window.KeyboardEvent
  globalThis.getComputedStyle = window.getComputedStyle
  globalThis.requestAnimationFrame = (cb) => window.setTimeout(() => cb(Date.now()), 0)
  globalThis.cancelAnimationFrame = (id) => window.clearTimeout(id)
  globalThis.IS_REACT_ACT_ENVIRONMENT = true

  window.scrollTo = () => {}
  window.matchMedia = (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  })

  // Reveal animations: report everything as visible immediately.
  class IO {
    constructor(callback) {
      this.callback = callback
    }
    observe(target) {
      this.callback([{ isIntersecting: true, target }], this)
    }
    unobserve() {}
    disconnect() {}
    takeRecords() { return [] }
  }
  window.IntersectionObserver = IO
  globalThis.IntersectionObserver = IO

  class RO {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  window.ResizeObserver = RO
  globalThis.ResizeObserver = RO

  // Record window.open calls (used by the quote form).
  window.__opened = []
  window.open = (href, target) => {
    window.__opened.push({ href, target })
    return { closed: false, focus() {} }
  }

  return dom
}
