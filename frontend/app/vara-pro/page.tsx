import DivisionPage from "../components/DivisionPage";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Architecture, Interior & Landscape Design in Kerala | Vara Pro",
  "Vara Pro by VARATECT offers bespoke architecture, interiors, landscape design and design consultancy for residential and commercial projects in Kerala.",
  "/vara-pro/",
);

const division = {
  "number": "01",
  "name": "Vara Pro",
  "tagline": "Your Vision, Our Signature",
  "summary": "Distinctive architecture, bespoke interiors and exceptional spatial experiences.",
  "details": "Vara Pro is the premium design division of VARATECT, dedicated to distinctive architecture, bespoke interiors and exceptional spatial experiences. Combining creative exploration, refined detailing and personalised design consultancy, we develop unique solutions for clients seeking something beyond the ordinary.",
  "image": "/images/varatect-facade-concept.webp",
  "includes": [
    "Distinctive architectural design",
    "Bespoke interior design",
    "Refined detailing and spatial planning",
    "Personalised design consultancy"
  ]
};

export default function Page() {
  return <DivisionPage division={division} />;
}
