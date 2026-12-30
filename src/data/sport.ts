import type { Photo } from "./home";
import { media, mediaFallback } from "@/lib/media";

export type SportPhoto = Photo & { caption: string };

export const sportMoments: SportPhoto[] = [
  {
    src: "/img/Desporto/maisdesporto/Imagem_1.jpg",
    alt: "Atletas da CERCI com equipamento desportivo e bolas de basquetebol.",
    caption: "Orgulho em representar a CERCI",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_2.jpg",
    alt: "Utentes e treinador junto ao painel das actividades da CERCI.",
    caption: "Desporto e comunidade",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_3.jpg",
    alt: "Participantes reunidos num encontro de desporto inclusivo.",
    caption: "Participação para todos",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_4.jpg",
    alt: "Atletas sentados no tatami durante uma actividade desportiva.",
    caption: "Aprender em conjunto",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_5.jpg",
    alt: "Atletas a jogar basquetebol num campo ao ar livre.",
    caption: "Movimento em equipa",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_6.jpg",
    alt: "Atletas da CERCI junto à entrada do centro.",
    caption: "Uma equipa que nos inspira",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_7.jpg",
    alt: "Atletas da CERCI a celebrar com bolas de basquetebol.",
    caption: "Conquistas partilhadas",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_8.jpg",
    alt: "Atleta a passar uma bola durante uma actividade desportiva ao ar livre.",
    caption: "Cada movimento conta",
  },
  {
    src: "/img/Desporto/maisdesporto/Imagem_9.jpg",
    alt: "Atletas da CERCI numa cerimónia de medalhas dos Special Olympics.",
    caption: "Esforço reconhecido",
  },
];

const judoPhotos = [
  "A.jpeg",
  "20230403_114649.jpg",
  "20230403_114653.jpg",
  "20230403_114710.jpg",
  "20230403_114731.jpg",
  "20230403_114816.jpg",
  "20230403_114855.jpg",
  "20230403_115013.jpg",
  "20230403_120141.jpg",
  "20230403_114622.jpg",
];

export const sportPage = {
  eyebrow: "Desporto e inclusão",
  title: "Movimento, coragem e **equipa**",
  lede: "O desporto cria oportunidades para desenvolver capacidades, experimentar novas conquistas e participar em conjunto. Conheça alguns momentos das actividades desportivas da CERCI-Maputo.",
  photo: {
    src: "/img/fotos/grupo-desporto.webp",
    alt: "Atletas e técnicos da CERCI reunidos num pavilhão desportivo.",
  } satisfies Photo,
  sections: [
    {
      id: "judo",
      title: "Judo: aprender em **movimento**",
      lede: "Cada treino é uma oportunidade para desenvolver concentração, equilíbrio, disciplina e confiança. Em grupo, cada movimento e cada conquista contam.",
      photos: judoPhotos.map((filename, index) => ({
        src: filename === "A.jpeg"
          ? `/img/Desporto/Judo/${encodeURIComponent(filename)}`
          : media(`Desporto/Judo/${filename}`),
        fallbackSrc: mediaFallback(`Desporto/Judo/${filename}`),
        alt: `Utentes da CERCI a participar numa actividade de judo, fotografia ${index + 1}.`,
        caption: [
          "O desporto aproxima-nos",
          "Concentração em cada movimento",
          "Praticar e ganhar confiança",
          "Equilíbrio e coordenação",
          "Aprender em conjunto",
          "Disciplina dentro e fora do tatami",
          "Cada treino, uma conquista",
          "Movimento com propósito",
          "Participação e inclusão",
          "Um espaço para aprender",
        ][index],
      } satisfies SportPhoto)),
    },
    {
      id: "basquete",
      title: "Basquetebol: jogar **em equipa**",
      lede: "O basquetebol é movimento, cooperação e alegria partilhada. Cada momento em campo dá espaço à participação e ao espírito de equipa.",
      photos: ["b.jpeg", "c.jpeg"].map((filename, index) => ({
        src: `/img/Desporto/Basquete/${encodeURIComponent(filename)}`,
        alt: `Utentes e equipa da CERCI numa actividade de basquetebol, fotografia ${index + 1}.`,
        caption: ["Jogar lado a lado", "A alegria de participar"][index],
      } satisfies SportPhoto)),
    },
  ],
};
