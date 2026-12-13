import { siteData } from './siteData';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import Products from './components/Products';
import Coverage from './components/Coverage';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import FocoCursor from './components/FocoCursor';

export default function App() {
  return (
    <>
      <SmoothScroll />
      <FocoCursor />
      <Header nav={siteData.nav} phoneHref={siteData.contact.phoneHref} />
      <main>
        <Hero
          yearsOfExperience={siteData.stats.yearsOfExperience}
          regionsCovered={siteData.stats.regionsCovered}
          phoneHref={siteData.contact.phoneHref}
        />
        <TrustBar yearsOfExperience={siteData.stats.yearsOfExperience} />
        <Services stats={siteData.stats} />
        <Products />
        <Coverage regions={siteData.regions} />
        <News />
        <Contact contact={siteData.contact} />
      </main>
      <Footer
        contact={siteData.contact}
        yearsOfExperience={siteData.stats.yearsOfExperience}
      />
    </>
  );
}
