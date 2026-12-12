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
  "summary": "Distinctive architecture, bespoke interiors and exceptional spatial experiences.",
  "details": "Vara Pro is the premium design division of VARATECT, dedicated to distinctive architecture, bespoke interiors and exceptional spatial experiences. Combining creative exploration, refined detailing and personalised design consultancy, we develop unique solutions for clients seeking something beyond the ordinary.",
  "logo": "/images/varapro.png",
  "image": "/images/background%20leaves%20varatect.jpg.jpeg",
  "detailsImage": "/images/background%20leaves%20varatect.jpg.jpeg",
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
