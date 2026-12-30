import { useRef, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type { SportPhoto } from "../../data/sport";

export default function SportGallery({ photos }: { photos: SportPhoto[] }) {
  const galleryRef = useRef<HTMLUListElement>(null);
  const [fallbackImages, setFallbackImages] = useState<Record<string, boolean>>({});
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="relative mt-7">
      <button
        type="button"
        aria-label="Ver fotografias anteriores"
        onClick={() => galleryRef.current?.scrollBy({ left: -240, behavior: "smooth" })}
        className="absolute top-1/2 left-0 z-10 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-verde-escuro text-branco shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-escuro"
      >
        <FiChevronLeft size={22} />
      </button>
      <ul
        ref={galleryRef}
        className="flex snap-x snap-mandatory list-none gap-3 overflow-x-auto scroll-smooth px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4"
      >
      {photos.map((photo) => {
        return (
          <li
            key={photo.src}
            className="group relative isolate aspect-[1.4] w-[72vw] max-w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl bg-verde-vivo/20 shadow-sm shadow-verde-escuro/10 sm:w-[30vw] md:w-[calc((100%-64px)/5)] md:max-w-none"
          >
            <img
              src={fallbackImages[photo.src] && photo.fallbackSrc ? photo.fallbackSrc : photo.src}
              alt={photo.alt}
              loading="lazy"
              onError={() => {
                if (photo.fallbackSrc && !fallbackImages[photo.src]) {
                  setFallbackImages((current) => ({ ...current, [photo.src]: true }));
                } else {
                  setFailedImages((current) => ({ ...current, [photo.src]: true }));
                }
              }}
              style={{ objectPosition: photo.focus }}
              hidden={failedImages[photo.src]}
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(.22,.7,.25,1)] group-hover:scale-105"
            />
          </li>
        );
      })}
      </ul>
      <button
        type="button"
        aria-label="Ver mais fotografias"
        onClick={() => galleryRef.current?.scrollBy({ left: 240, behavior: "smooth" })}
        className="absolute top-1/2 right-0 z-10 grid h-10 w-10 translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-verde-escuro text-branco shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-escuro"
      >
        <FiChevronRight size={22} />
      </button>
    </div>
  );
}
