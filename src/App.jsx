import { useEffect } from 'react'
import styled, { ThemeProvider } from 'styled-components'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import SocialSidebar from './components/SocialSidebar'
import EmailSidebar from './components/EmailSidebar'
import { GlobalStyles, theme } from './styles/GlobalStyles'

const Main = styled.main`
  width: min(100%, 1100px);
  margin: 0 auto;
  padding: 0 1.6rem;

  @media (min-width: 768px) {
    padding: 0 4.2rem;
  }

  @media (min-width: 1080px) {
    padding: 0 6.4rem;
  }
`

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2, rootMargin: '0px 0px -40px 0px' },
    )

    revealElements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Navbar />
      <SocialSidebar />
      <EmailSidebar />
      <Main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </Main>
      <Footer />
    </ThemeProvider>
  )
}

export default App
