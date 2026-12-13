import type { Metadata } from "next";
import DivisionPage from "../components/DivisionPage";

export const metadata: Metadata = {
  title: "Vara Pro | Architecture & Interiors",
  description:
    "Explore distinctive architecture, bespoke interiors and spatial design through Vara Pro by VARATECT.",
  alternates: {
    canonical: "/vara-pro/",
  },
};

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
