import { useLayoutEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Contact from './components/Contact'
import Expertise from './components/Expertise'
import Footer from './components/Footer'
import SelectedWork from './components/SelectedWork'
import { LangProvider } from './i18n'
import { ScrollProgress } from './motion/layers'

/**
 * Opens links such as /?lang=en#projetos at their section. The browser looks for
 * the anchor before React has rendered it, so the first jump is done here. On
 * reload and back/forward the browser restores the position itself.
 */
function useOpenAtAnchor() {
  useLayoutEffect(() => {
    const [navigation] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    const id = window.location.hash.slice(1)
    const target = id ? document.getElementById(id) : null
    if (!target || (navigation && navigation.type !== 'navigate')) return

    const go = () => target.scrollIntoView({ behavior: 'instant' })
    go()

    // Web fonts and the remaining layout settle later and move the section;
    // correct once, unless the visitor is already scrolling.
    const controller = new AbortController()
    const { signal } = controller
    for (const type of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
      window.addEventListener(type, () => controller.abort(), { signal, passive: true })
    }
    const settle = () =>
      document.fonts.ready.then(() => {
        if (signal.aborted) return
        go()
        controller.abort()
      })
    if (document.readyState === 'complete') settle()
    else window.addEventListener('load', settle, { signal })
    return () => controller.abort()
  }, [])
}

export default function App() {
  useOpenAtAnchor()
  return (
    <LangProvider>
      <div className="min-h-screen overflow-x-clip bg-paper text-ink">
        <ScrollProgress />
        <Header />
        <main>
          <Hero />
          <SelectedWork />
          <Expertise />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
