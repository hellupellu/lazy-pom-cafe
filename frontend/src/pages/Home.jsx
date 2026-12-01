import WelcomeSection from "../components/WelcomeSection";
import Deals from "../components/Deals";
import Menu from "../components/Menu";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Location from "../components/Location";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <WelcomeSection />
      <Deals />
      <Menu />
      <Gallery />
      <Contact />
      <Location />
      <Footer />
    </>
  );
}

export default Home;
