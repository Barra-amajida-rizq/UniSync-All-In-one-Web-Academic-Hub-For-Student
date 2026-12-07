import Navbar from "./components/layout/navbar";
import FrameHero from "./components/mockups/frame-hero";
import style from "./page.module.css";

export default function Home() {
  return (
   <>
   <div className={style.heroContainer}>
      <Navbar />
      <FrameHero />
    </div>
   </>
  );
}
