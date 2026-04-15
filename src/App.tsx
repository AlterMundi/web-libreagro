import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Plantineras from './pages/Plantineras'

export type Route = 'home' | 'plantineras'

function readRoute(): Route {
  const hash = window.location.hash.replace('#/', '').replace('#', '')
  if (hash === 'plantineras') return 'plantineras'
  return 'home'
}

function App() {
  const [route, setRoute] = useState<Route>(readRoute)

  useEffect(() => {
    const handler = () => {
      setRoute(readRoute())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])

  // Apply page-level theming class to body so plantineras can override palette
  useEffect(() => {
    document.body.dataset.page = route
  }, [route])

  return (
    <>
      <Header current={route} />
      <main>
        {route === 'home' && <Home />}
        {route === 'plantineras' && <Plantineras />}
      </main>
      <Footer />
    </>
  )
}

export default App
