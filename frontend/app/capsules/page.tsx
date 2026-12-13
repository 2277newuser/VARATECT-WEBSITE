import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Architecture & Design Services in Kerala",
  "Explore VARATECT's architecture, home design, renovation and commercial design services for projects in Pathanamthitta and Kerala.",
  "/capsules/",
);

const capsules = [
  {
    number: "01",
    name: "Vara Pro",
    tagline: "Your Vision, Our Signature",
    description:
      "Premium architecture, bespoke interiors and exceptional spatial experiences.",
    image: "/images/varatect-facade-concept.webp",
    imageAlt: "Contemporary architectural facade concept",
    logo: "/images/varapro.png",
    href: "/vara-pro/",
  },
  {
    number: "02",
    name: "Vara Home",
    tagline: "Your Dream, Our Design",
    description:
      "Thoughtfully designed homes shaped around your lifestyle and individuality.",
    image: "/images/varatect-residential-visualisation.webp",
    imageAlt: "Residential architecture surrounded by greenery",
    logo: "/images/varahome.png",
    href: "/vara-home/",
  },
  {
    number: "03",
    name: "Vara Revive",
    tagline: "Your Past, Our Vision",
    description:
      "Renewing existing spaces into functional and inspiring environments.",
    image: "/images/varatect-entry-concept.webp",
    imageAlt: "Refined architectural entry concept",
    logo: "/images/vararevive.png",
    href: "/vara-revive/",
  },
  {
    number: "04",
    name: "Vara BIZ",
    tagline: "Your Brand, Our Balance",
    description:
      "Innovative commercial spaces shaped around your brand and business vision.",
    image: "/images/varatect-commercial-visualisation.webp",
    imageAlt: "Contemporary commercial architecture visualisation",
    logo: "/images/varabis.png",
    href: "/vara-biz/",
  },
];

export default function CapsulesPage() {
  return (
    <main className="min-h-screen bg-[#e8efe7] text-[#20231f]">
      <SiteHeader />

      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-16 sm:px-8 md:pb-14 md:pt-24 lg:px-14">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
          What we do
        </p>
        <div className="mt-5 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h1 className="max-w-4xl text-[clamp(2.75rem,5.6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.06em]">
            Four capsules.
            <br />
            <span className="font-serif font-normal italic text-[#526c4e]">
              One design philosophy.
            </span>
          </h1>
          <p className="max-w-lg text-sm leading-7 text-[#646961]">
            Find the right design team for your space. Each VARATECT capsule is
            shaped around a different vision, from a new home to a renewed or
            commercial space.
          </p>
        </div>
      </section>

      <section
        aria-label="VARATECT design capsules"
        className="mx-auto grid max-w-[1440px] gap-5 px-5 pb-20 sm:grid-cols-2 sm:px-8 md:gap-7 md:pb-28 lg:px-14"
      >
        {capsules.map((capsule) => (
          <Link
            key={capsule.number}
            href={capsule.href}
            className="group overflow-hidden rounded-2xl border border-[#26362f]/10 bg-[#f1f5ef] transition-shadow hover:shadow-[0_16px_34px_rgba(32,35,31,0.12)]"
          >
            <div className="relative aspect-[1.35] overflow-hidden bg-[#d3ddd2]">
              <Image
                src={capsule.image}
                alt={capsule.imageAlt}
                fill
                priority={capsule.number === "01"}
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171b17]/70 via-transparent to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full bg-[#e8efe7]/95 px-3 py-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-[#555950]">
                Capsule · {capsule.number} / 04
              </span>
              <Image
                src={capsule.logo}
                alt={`${capsule.name} logo`}
                width={140}
                height={50}
                className="absolute bottom-4 left-4 h-12 w-40 object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]"
              />
              <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#e8efe7] text-[#26362f] transition-colors group-hover:bg-[#526c4e] group-hover:text-white">
                <span aria-hidden="true">↗</span>
              </span>
            </div>
            <div className="p-5 sm:p-6">
              <p className="text-[9px] font-medium uppercase tracking-[0.14em] text-[#526c4e]">
                {capsule.tagline}
              </p>
              <h2 className="mt-2 text-xl font-medium tracking-[-0.04em] sm:text-2xl">
                {capsule.name}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#687067]">
                {capsule.description}
              </p>
            </div>
          </Link>
        ))}
      </section>

      <section className="bg-[#26362f] px-5 py-16 text-[#e8efe7] sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c5d5bd]">
              Have a project in mind?
            </p>
            <h2 className="mt-4 max-w-2xl text-4xl font-medium leading-tight tracking-[-0.06em] md:text-5xl">
              Let&apos;s find your starting point.
            </h2>
          </div>
          <Link
            href="/contact/"
            className="w-fit rounded-full bg-[#e8efe7] px-6 py-4 text-[11px] font-medium text-[#26362f] transition-colors hover:bg-[#c5d5bd]"
          >
            Talk to our team
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
