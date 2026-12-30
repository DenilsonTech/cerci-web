import { useRef } from "react";
import {
  FiActivity,
  FiAward,
  FiHeart,
  FiTarget,
  FiUsers,
} from "react-icons/fi";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import SportGallery from "../components/desporto/SportGallery";
import Reveal from "../components/ui/Reveal";
import { wrap } from "../components/ui/styles";
import { sportMoments, sportPage } from "../data/sport";

const benefits = [
  { icon: FiTarget, text: "Concentração em cada movimento" },
  { icon: FiHeart, text: "Praticar e ganhar confiança" },
  { icon: FiActivity, text: "Equilíbrio e coordenação" },
  { icon: FiUsers, text: "Aprender em conjunto" },
  { icon: FiAward, text: "Disciplina dentro e fora do tatami" },
];

const photos = [
  ...sportMoments,
  ...sportPage.sections.flatMap((section) => section.photos),
];

export default function Desporto() {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <>
      <header
        ref={heroRef}
        className="relative isolate mx-2.5 mt-2.5 grid grid-cols-1 overflow-hidden rounded-2xl bg-branco pt-20 sm:mx-4 sm:mt-4 lg:h-[460px] lg:grid-cols-[1.15fr_1.9fr_.9fr] lg:items-stretch lg:pt-24"
      >
        <Navbar heroRef={heroRef} />
        <div className="relative z-[1] flex flex-col justify-center px-6 py-7 sm:px-9 lg:px-4 lg:py-5">
          <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full bg-verde-escuro px-3 py-1.5 text-sm font-bold text-branco">
            <FiActivity size={17} />
            Desporto
          </span>
          <h1 className="m-0 text-[clamp(1.65rem,3.3vw,3rem)] leading-[1.02] font-extrabold tracking-[-.04em] text-verde-escuro">
            Desporto
            <span className="block text-verde-vivo">Inclusivo</span>
          </h1>
          <span className="mt-4 h-1 w-14 rounded-full bg-verde-vivo" />
          <p className="mb-0 max-w-[36ch] text-[.95rem] leading-relaxed text-preto/80 lg:text-[.84rem] lg:leading-snug">
            O desporto na CERCI é uma oportunidade para desenvolver concentração,
            equilíbrio, disciplina e confiança. Em grupo, cada movimento e cada
            conquista contam.
          </p>
        </div>

        <div className="relative min-h-[210px] overflow-hidden px-4 pb-5 sm:px-7 lg:my-4 lg:min-h-0 lg:overflow-visible lg:bg-verde-lima lg:px-0 lg:py-0 lg:[clip-path:polygon(18%_0,100%_0,82%_100%,0_100%)]">
          <img
            src="/img/Desporto/maisdesporto/Imagem_4.jpg"
            alt="Utentes e treinadores reunidos durante uma actividade desportiva da CERCI."
            fetchPriority="high"
            className="h-full min-h-[210px] w-full rounded-[2rem] object-cover object-center shadow-lg shadow-verde-escuro/10 lg:absolute lg:inset-y-0 lg:left-2 lg:h-full lg:min-h-0 lg:w-[calc(100%-8px)] lg:rounded-none"
          />
        </div>

        <div className="relative z-[1] flex min-h-0 flex-row items-center gap-4 bg-verde-escuro px-6 py-5 text-branco sm:mx-7 sm:mb-5 sm:rounded-2xl lg:my-4 lg:mr-4 lg:ml-[-18px] lg:flex-col lg:items-start lg:justify-center lg:gap-0 lg:rounded-none lg:py-5 lg:pr-5 lg:pl-12 lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          <FiAward size={34} strokeWidth={1.5} className="mb-0 shrink-0 text-verde-lima lg:mb-3" />
          <p className="m-0 max-w-none text-[clamp(1.05rem,1.6vw,1.4rem)] leading-tight font-extrabold lg:max-w-[18ch]">
            Mais que actividade física, inclusão, disciplina e superação.
          </p>
          <span className="hidden h-1 w-14 rounded-full bg-verde-lima lg:mt-5 lg:block" />
        </div>
      </header>

      <main id="conteudo" className="pb-10">
        <section aria-labelledby="beneficios-title" className="py-7 sm:py-8">
          <div className={wrap}>
            <div className="mb-5 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-verde-escuro" />
              <h2
                id="beneficios-title"
                className="m-0 text-center text-xl font-extrabold tracking-tight text-verde-escuro sm:text-2xl"
              >
                Principais Benefícios
              </h2>
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-verde-escuro" />
            </div>
            <ul className="m-0 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-3 md:grid-cols-5 md:gap-2">
              {benefits.map(({ icon: Icon, text }, index) => (
                <Reveal
                  as="li"
                  key={text}
                  delay={index * 0.05}
                  className="flex min-h-[110px] flex-col items-center justify-center gap-2 rounded-2xl border border-verde-escuro/5 bg-verde-vivo/10 px-3 py-4 text-center text-sm leading-tight font-semibold text-preto/85"
                >
                  <Icon aria-hidden="true" size={29} className="shrink-0 text-verde-escuro" />
                  {text}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="momentos-title" className="pt-1 pb-5 sm:pt-2">
          <div className={wrap}>
            <div className="mb-4 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-verde-escuro" />
              <h2
                id="momentos-title"
                className="m-0 text-center text-xl font-extrabold tracking-tight text-verde-escuro sm:text-2xl"
              >
                Momentos em Actividade
              </h2>
              <span aria-hidden="true" className="h-1 w-8 rounded-full bg-verde-escuro" />
            </div>
            <SportGallery photos={photos} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
