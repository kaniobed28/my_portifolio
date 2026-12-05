import './styles.css';
import Nav from './sections/Nav';
import Hero from './sections/Hero';
import Work from './sections/Work';
import { WebWork, Services } from './sections/WebWork';
import About from './sections/About';
import { Contact, Footer } from './sections/Contact';

function App() {
  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <Work />
        <WebWork />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
