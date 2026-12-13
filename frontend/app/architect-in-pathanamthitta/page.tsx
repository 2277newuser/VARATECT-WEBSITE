import Image from "next/image";
import Link from "next/link";
import SiteFooter from "../components/SiteFooter";
import SiteHeader from "../components/SiteHeader";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "Architect in Pathanamthitta",
  "Looking for an architect or interior designer in Pathanamthitta? VARATECT offers house planning, landscape design, renovation and commercial design across Kerala.",
  "/architect-in-pathanamthitta/",
);

const services = [
  {
    title: "Home architecture & planning",
    description:
      "Plan a new home around your site, daily routines, priorities and budget.",
    href: "/vara-home/",
    label: "Explore Vara Home",
  },
  {
    title: "Interior design",
    description:
      "Coordinate interior spaces with the architecture, use of each room and your preferred character.",
    href: "/vara-pro/",
    label: "Explore Vara Pro",
  },
  {
    title: "Landscape design",
    description:
      "Shape outdoor spaces around the home, site, planting, circulation and Kerala's climate.",
    href: "/vara-home/",
    label: "Explore Vara Home",
  },
  {
    title: "Renovation & remodelling",
    description:
      "Rework an existing home or space while considering what should be retained, improved or renewed.",
    href: "/vara-revive/",
    label: "Explore Vara Revive",
  },
  {
    title: "Commercial design",
    description:
      "Develop business spaces with their function, visitors and brand needs in mind.",
    href: "/vara-biz/",
    label: "Explore Vara BIZ",
  },
];

const considerations = [
  {
    title: "The site",
    description:
      "Understand the plot, access, surroundings and applicable planning requirements before shaping the layout.",
  },
  {
    title: "Climate and comfort",
    description:
      "Consider daylight, shade, cross-ventilation, rain protection and material choices for Kerala's climate.",
  },
  {
    title: "How you use the space",
    description:
      "Let household routines, business needs, privacy and future flexibility guide the design decisions.",
  },
];

const faqs = [
  {
    question: "Do you design house plans in Pathanamthitta?",
    answer:
      "VARATECT offers residential architecture and home planning in Pathanamthitta. We begin by understanding your plot, priorities and project brief before discussing the design scope.",
  },
  {
    question: "Do you offer interior design in Pathanamthitta?",
    answer:
      "Yes. Interior design can be coordinated with the home's layout, lighting, storage, materials and the way each room will be used.",
  },
  {
    question: "How much do architect fees cost in Kerala?",
    answer:
      "Fees depend on the project area, complexity and services required. Share your location and project brief with VARATECT to discuss an appropriate scope and fee proposal.",
  },
  {
    question: "How do I choose the best architecture firm in Kerala?",
    answer:
      "The right fit depends on your project type, site, priorities and budget. Compare relevant portfolio work, clarify which examples are concepts or completed projects, and ask about credentials, deliverables, communication and fees. VARATECT provides architecture and design consultancy for residential, commercial and renovation projects in Pathanamthitta and across Kerala.",
  },
  {
    question:
      "Can architecture, interiors and landscape design be planned together?",
    answer:
      "Yes. Coordinating these disciplines early can help connect the home's layout, interior spaces and outdoor areas while responding to the site and climate.",
  },
  {
    question: "What should I prepare before contacting an architect?",
    answer:
      "A rough idea of the site or existing space, what you hope to change, your priorities and any timing you have in mind is a useful start. You can contact us even if your plans are still taking shape.",
  },
];

export default function PathanamthittaArchitecturePage() {
  return (
    <main className="min-h-screen bg-[#e8efe7] text-[#20231f]">
      <SiteHeader />

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1fr_0.85fr] md:items-center md:py-20 lg:px-14">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
            Architecture · Pathanamthitta · Kerala
          </p>
          <h1 className="mt-5 max-w-3xl text-[clamp(2.5rem,5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.06em]">
            Architecture, Interior &amp; Landscape Design in{" "}
            <span className="font-serif font-normal italic text-[#526c4e]">
              Pathanamthitta.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#5e635c]">
            Looking for an architect in Pathanamthitta? VARATECT offers
            architecture, home planning, interior and landscape design,
            renovation and commercial design for projects in Pathanamthitta and
            across Kerala.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#6b6e67]">
            Whether you are starting with a new plot, improving an existing
            home or planning a business space, we begin by understanding the
            people, site and purpose behind the project.
          </p>
          <Link
            href="/contact/"
            className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#26362f] px-6 py-4 text-[11px] font-medium text-white transition-colors hover:bg-[#526c4e]"
          >
            Discuss your Pathanamthitta project
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-[#d3ddd2] sm:min-h-[380px]">
          <Image
            src="/images/varatect-residential-visualisation.webp"
            alt="Concept visualisation of a contemporary home in a green landscape"
            fill
            priority
            sizes="(max-width: 768px) 100vw, 45vw"
            className="object-cover"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#202b26]/85 px-4 py-2 text-[9px] uppercase tracking-[0.14em] text-white">
            Residential concept visualisation
          </span>
        </div>
      </section>

      <section className="bg-[#dfe9df] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
            Design services
          </p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.06em]">
            Architecture and design for different kinds of projects.
          </h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((service, index) => (
              <article
                key={service.title}
                className="flex flex-col border-t border-[#20231f]/20 py-5 sm:px-4 sm:first:pl-0 lg:first:pl-0"
              >
                <span className="text-[10px] font-medium tracking-[0.12em] text-[#526c4e]">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.03em]">
                  {service.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#4f574f]">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="mt-5 w-fit border-b border-[#20231f]/30 pb-1 text-xs transition-colors hover:border-[#526c4e] hover:text-[#526c4e]"
                >
                  {service.label}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:py-24 lg:px-14">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
            Design with context
          </p>
          <h2 className="mt-4 max-w-lg text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.06em]">
            Good design starts with the place and the people.
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-7 text-[#5e635c]">
            For projects in Pathanamthitta, design discussions can include the
            site, local climate, natural light, ventilation, rain protection
            and the practical needs of the people who will use the space.
            Every project is considered on its own requirements.
          </p>
        </div>
        <div className="grid gap-5">
          {considerations.map((item, index) => (
            <article
              key={item.title}
              className="grid gap-3 border-t border-[#20231f]/20 pt-5 sm:grid-cols-[64px_1fr]"
            >
              <span className="text-[10px] font-medium tracking-[0.12em] text-[#526c4e]">
                0{index + 1}
              </span>
              <div>
                <h3 className="text-lg font-medium tracking-[-0.03em]">
                  {item.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5e635c]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#dfe9df] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto grid max-w-[1440px] gap-8 md:grid-cols-[0.7fr_1.3fr] md:gap-16">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
              Frequently asked
            </p>
            <h2 className="mt-4 max-w-md text-[clamp(2rem,4vw,3.25rem)] font-medium leading-[1.02] tracking-[-0.06em]">
              Planning a project in Pathanamthitta?
            </h2>
          </div>
          <div className="grid gap-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-[#26362f]/10 bg-white/45 px-5 sm:px-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#526c4e]/25 text-lg font-normal text-[#526c4e] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-sm leading-6 text-[#4f574f]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#26362f] px-5 py-16 text-[#e8efe7] sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#c5d5bd]">
              Start with a conversation
            </p>
            <h2 className="mt-4 max-w-2xl text-[clamp(2rem,4vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.06em]">
              Tell us what you want to make possible.
            </h2>
          </div>
          <Link
            href="/contact/"
            className="w-fit rounded-full bg-[#e8efe7] px-6 py-4 text-[11px] font-medium text-[#26362f] transition-colors hover:bg-[#c5d5bd]"
          >
            Contact VARATECT
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
