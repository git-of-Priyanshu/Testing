import Hero from "./components/Hero";
import LoveLetter from "./components/LoveLetter";
import MemoryGallery from "./components/MemoryGallery";
import Reasons from "./components/Reasons";
import Finale from "./components/Finale";
import useLenis from "./hooks/useLenis";

export default function App() {

  useLenis();

  return (

    <main className="story-container">

      <Hero />

      <LoveLetter />

      <MemoryGallery />

      <Reasons />

      <Finale />

    </main>

  );

}