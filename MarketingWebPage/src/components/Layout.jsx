import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { ToastProvider } from './Toast'

// Page-level scroll: jump to top on navigation, or to the #anchor when there is one.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

export default function Layout() {
  return (
    <ToastProvider>
      {/* ambient page background */}
      <div
        aria-hidden="true"
        className="fixed inset-0 -z-10 bg-[radial-gradient(1100px_600px_at_80%_-10%,rgba(53,121,190,0.35),transparent_60%),radial-gradient(800px_500px_at_-10%_30%,rgba(169,208,74,0.1),transparent_60%),linear-gradient(180deg,var(--color-navy-900),var(--color-navy-950)_70%)]"
      >
        <div className="absolute right-[6%] top-[8%] h-[360px] w-[360px] animate-drift rounded-full bg-brand opacity-50 blur-[90px]" />
        <div className="absolute bottom-[10%] left-[4%] h-[280px] w-[280px] animate-drift rounded-full bg-lime opacity-[0.18] blur-[90px] [animation-delay:-8s]" />
      </div>

      <ScrollManager />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </ToastProvider>
  )
}
