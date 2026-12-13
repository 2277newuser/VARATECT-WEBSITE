import DivisionPage from "../components/DivisionPage";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Architecture & Interior Design in Kerala | Vara Pro",
  "Vara Pro by VARATECT offers bespoke architecture, interiors and design consultancy for residential and commercial projects in Kerala.",
  "/vara-pro/",
);

const division = {
  "number": "01",
  "name": "Vara Pro",
  "tagline": "Your Vision, Our Signature",
  "summary": "Distinctive architecture, bespoke interiors and personal design consultancy for spaces with character.",
  "details": "Vara Pro is our premium architecture and interiors offering. We bring together creative exploration, considered planning and refined detailing to develop individual design solutions shaped around your aspirations, site and way of living.",
  "image": "/images/varatect-residential-visualisation.webp",
  "heroOverlay": true,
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
