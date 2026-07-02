import { useState } from "react";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Events from "./components/Events";
import Journey from "./components/Journey";
import About from "./components/About";
import Categories from "./components/Categories";
import Disciplines from "./components/Disciplines";
import WhyRegister from "./components/WhyRegister";
import JoinEcosystem from "./components/JoinEcosystem";
import Sponsors from "./components/Sponsors";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <LoadingScreen onDone={() => setLoading(false)} />}
      <div className="min-h-screen bg-void text-bone antialiased selection:bg-crimson selection:text-bone">
        <Navbar />
        <main>
          <Hero />
          <Events />
          <Journey />
          <About />
          <Categories />
          <Disciplines />
          <WhyRegister />
          <JoinEcosystem />
          <Sponsors />
        </main>
        <Footer />
      </div>
    </>
  );
}
