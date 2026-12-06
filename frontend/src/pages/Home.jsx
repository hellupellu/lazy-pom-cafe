import WelcomeSection from "../components/WelcomeSection";
import Deals from "../components/Deals";
import Menu from "../components/Menu";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Location from "../components/Location";
import SpotifyPlaylist from "../components/SpotifyPlaylist";

function Home() {
  return (
    <>
      <div className="welcome-spotify">
        <WelcomeSection />
        <SpotifyPlaylist />
      </div>
      <Deals />
      <Menu />
      <Gallery />
      <Contact />
      <Location />
    </>
  );
}

export default Home;
