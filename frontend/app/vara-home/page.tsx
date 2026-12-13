import DivisionPage from "../components/DivisionPage";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Home Design & Architecture in Kerala | Vara Home",
  "Plan a home around your site and lifestyle with Vara Home by VARATECT. Residential architecture, interiors and landscape design across Kerala.",
  "/vara-home/",
);

const division = {
  "number": "02",
  "name": "Vara Home",
  "tagline": "Your Dream, Our Design",
  "summary": "Thoughtfully designed homes shaped around your lifestyle, aspirations and individuality.",
  "details": "Vara Home is dedicated to creating thoughtfully designed homes that reflect your lifestyle, aspirations and individuality. From initial planning and architectural design to interiors and landscape design, we transform your dream of a home into a meaningful living experience. Every space is designed with creativity, functionality and attention to detail.",
  "image": "/images/varatect-residential-visualisation.webp",
  "heroOverlay": true,
  "includes": [
    "Initial home planning",
    "Architectural design",
    "Interior design",
    "Landscape design"
  ]
};

export default function Page() {
  return <DivisionPage division={division} />;
}
