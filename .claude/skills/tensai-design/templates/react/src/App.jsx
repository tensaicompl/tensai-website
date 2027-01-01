import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {/* ↓ Add more sections here. See ../../references/website/ for patterns (FeatureGrid, Showcase, Pricing, CTA). */}
      </main>
      <Footer />
    </>
  );
}
