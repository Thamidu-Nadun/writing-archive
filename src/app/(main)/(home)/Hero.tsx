import MagicCursor from "./MagicCursor";
import bgImage from "@/public/images/hero-5.png";

function Hero() {
  return (
    <div
      className="relative flex min-h-[90svh] flex-col items-start justify-end gap-5 px-6 pb-14 sm:h-[90vh] sm:gap-8 sm:pl-12 sm:pr-10 sm:pb-16 md:pl-28 md:pr-0 md:pb-20 bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${bgImage.src})`,
        zIndex: -10,
      }}
    >
      <p className="text-muted max-w-[34ch] text-xs tracking-widest uppercase">
        AN INDEPENDENT COLLECTION OF WORDS & MUSIC
      </p>
      <h2 className="text-[clamp(2.75rem,12vw,4rem)] leading-[.9] font-cormorant sm:text-[clamp(4rem,10vw,8.5rem)]">
        Some things are <br />
        better left <span className="text-muted italic">in words.</span>
      </h2>
      <p className="max-w-[50ch] text-base text-muted sm:text-lg">
        Poems, melodies, stories, and thoughts collected along the way. A small
        corner of the internet, made by Nadun.
      </p>
    </div>
  );
}

export default Hero;
