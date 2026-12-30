import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hero } from "../../data/home";
import Navbar from "../layout/Navbar";
import Emphasis from "../ui/Emphasis";
import Backdrop from "../ui/Backdrop";
import { btn, headingDisplay } from "../ui/styles";

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;
const photos = hero.photos?.length ? hero.photos : [hero.photo];

function isFullBleed() {
  return window.innerWidth < 768 || window.scrollY <= 80;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const [fullBleed, setFullBleed] = useState(isFullBleed);
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    if (photos.length < 2) return;

    photos.slice(1).forEach(({ src }) => {
      const image = new window.Image();
      image.src = src;
    });

    const timer = window.setInterval(() => {
      setPhotoIndex((index) => (index + 1) % photos.length);
    }, 10_000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const update = () => setFullBleed(isFullBleed());
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div id="topo">
      <header
        ref={heroRef}
        className={`relative mx-auto flex min-h-screen w-full items-center overflow-hidden bg-linear-to-br from-verde-escuro to-preto pt-24 transition-all duration-500 ease-in-out ${
          fullBleed ? "" : "md:mt-3.5 md:w-[95%] md:rounded-2xl"
        }`}
      >
        {photos.map((photo, index) => (
          <div
            key={photo.src}
            aria-hidden={index !== photoIndex}
            className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
              index === photoIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
            }`}
          >
            <Backdrop
              photo={photo}
              label={hero.image}
              priority={index === 0}
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-preto/55 via-preto/25 to-preto/50" />

        <Navbar heroRef={heroRef} />

        <div className="relative z-[2] w-full px-7 text-center text-branco">
          <h1
            className={`enter ${headingDisplay} text-shadow-lg text-shadow-preto/45`}
            style={delay(0.15)}
          >
            <Emphasis text={hero.title} dark />
          </h1>
          <p
            className="enter mx-auto mt-[18px] max-w-[46ch] text-[1.02rem] text-branco/95 text-shadow-md text-shadow-preto/50"
            style={delay(0.32)}
          >
            {hero.subtitle}
          </p>
          <div className="enter mt-[26px] flex flex-wrap justify-center gap-3" style={delay(0.48)}>
            {hero.actions.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className={action.variant === "accent" ? btn.lime : btn.glass}
              >
                {action.label}
              </a>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
}
