import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import NewsEvents from "@/components/NewsEvents";
import MediaVideo from "@/components/MediaVideo";
import Publications from "@/components/Publications";
import EventRegistration from "@/components/EventRegistration";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <NewsEvents />
      <MediaVideo />
      <Publications />
      <EventRegistration />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;