import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/FounderSection";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import Contact from "../components/Contact";
import Booking from "../components/Booking";
import Footer from "../components/Footer";
import FounderSection from "../components/FounderSection";

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Miri Makeup & Hair | Luxury Beauty in Vinovo</title>
        <meta name="description" content="5.0-rated women-owned makeup and hair studio in Vinovo, Italy." />
      </Helmet>

      <Navbar />
      <Hero />
      <FounderSection />
      <Services />
      <Gallery />
      <Reviews />
      <Contact />
      <Booking />
      <Footer />
    </>
  );
}
