import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Certificates from './components/Certificates';
import Parents from './components/Parents';
import Contact from './components/Contact';
import { ErrorBoundary } from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navigation />
      <main id="main" className="sheet">
        <Hero />
        <About />
        <Experience />
        <Certificates />
        <Parents />
        <Contact />
        <footer className="footer row">
          <div className="margin-note" />
          <div className="body">© {new Date().getFullYear()} Winfred Kendi</div>
        </footer>
      </main>
    </ErrorBoundary>
  );
}

export default App;
