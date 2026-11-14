import { useEffect } from 'react'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Wrapper from './components/wraper'
import Home from './pages/Home'
import { whatsappUrl } from './utils/contact'

const upcomingPages = [
  '/about',
  '/services',
  '/medicines',
  '/consultation',
  '/health-resources',
  '/contact',
  '/faq',
  '/privacy-policy',
  '/terms',
  '/medical-disclaimer',
]

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function PagePlaceholder({ eyebrow, title, text }) {
  return (
    <section className="py-24 sm:py-32">
      <Wrapper>
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-4xl font-medium tracking-tight sm:text-5xl">{title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">{text}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn btn-primary">
              <ArrowLeft className="size-4" />
              Back to Home
            </Link>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
              <MessageCircle className="size-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </Wrapper>
    </section>
  )
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-cream"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          {upcomingPages.map((path) => (
            <Route
              key={path}
              path={path}
              element={
                <PagePlaceholder
                  eyebrow="Coming soon"
                  title="This page is being prepared."
                  text="We are working on this page. In the meantime, you can return to the homepage or contact us directly."
                />
              }
            />
          ))}
          <Route
            path="*"
            element={
              <PagePlaceholder
                eyebrow="Page not found"
                title="We couldn't find that page."
                text="The page you are looking for does not exist. Please return to the homepage or contact us directly."
              />
            }
          />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  )
}

export default App
