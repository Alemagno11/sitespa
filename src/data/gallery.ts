import hero from "../assets/images/hero/hero-main.jpg";
import closeup01 from "../assets/images/gallery/closeups/closeup-01.jpg";
import closeup02 from "../assets/images/gallery/closeups/closeup-02.jpg";
import closeup03 from "../assets/images/gallery/closeups/closeup-03.jpg";
import closeup04 from "../assets/images/gallery/closeups/closeup-04.jpg";
import workshop01 from "../assets/images/gallery/workshop/workshop-01.jpg";
import workshop02 from "../assets/images/gallery/workshop/workshop-02.jpg";
import pair1Before from "../assets/images/gallery/before-after/pair1-before.jpg";
import pair1After from "../assets/images/gallery/before-after/pair1-after.jpg";
import pair2Before from "../assets/images/gallery/before-after/pair2-before.jpg";
import pair2After from "../assets/images/gallery/before-after/pair2-after.jpg";

export { hero as heroImage };

export type GalleryItem = {
  src: ImageMetadata;
  alt: string;
  isPlaceholder: boolean;
};

// Fotos de banco (Unsplash) usadas como referência visual de estilo até termos
// fotografia própria da loja — ver src/assets/images/SOURCES.md.
export const galleryItems: GalleryItem[] = [
  { src: workshop01, alt: "Par de tênis estilo esportivo", isPlaceholder: true },
  { src: closeup01, alt: "Tênis em tons pastel", isPlaceholder: true },
  { src: pair2Before, alt: "Tênis colorido em estúdio", isPlaceholder: true },
  { src: closeup03, alt: "Tênis preto em destaque", isPlaceholder: true },
  { src: workshop02, alt: "Tênis verde-limão em fundo colorido", isPlaceholder: true },
  { src: closeup02, alt: "Tênis branco e laranja", isPlaceholder: true },
  { src: pair2After, alt: "Tênis cano alto em tons pastel", isPlaceholder: true },
  { src: closeup04, alt: "Tênis preto em ângulo dinâmico", isPlaceholder: true },
  { src: pair1Before, alt: "Tênis branco em dia de chuva", isPlaceholder: true },
  { src: pair1After, alt: "Tênis branco e laranja em estúdio", isPlaceholder: true },
];
