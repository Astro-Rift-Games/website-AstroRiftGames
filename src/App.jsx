import './App.css'
import { LanguageProvider } from './contexts/LanguageContext';
import { Nav, Footer } from './components/Index';
import { Hero, About, Services, Projects, Contact } from './sections/'

function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen text-white">
        <Nav />
        <main>
          <Hero />
          <Projects />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
