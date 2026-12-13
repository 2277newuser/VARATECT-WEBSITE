"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { MaskLine, ScrollProgress } from "./MotionKit";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

type Division = {
  number: string;
  name: string;
  tagline: string;
  summary: string;
  details: string;
  image: string;
  heroOverlay?: boolean;
  includes: string[];
};

const process = [
  {
    number: "01",
    title: "Understand your brief",
    description:
      "We begin with your goals, the needs of the people using the space and the character of the site.",
  },
  {
    number: "02",
    title: "Explore possibilities",
    description:
      "We consider how the space should work and develop a design direction around your requirements.",
  },
  {
    number: "03",
    title: "Refine the design",
    description:
      "We bring the chosen direction together through considered planning and thoughtful details.",
  },
];

export default function DivisionPage({ division }: { division: Division }) {
  // Parallax for the hero image
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "11%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0px", "-50px"]);

  const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  };

  return (
    <main className="min-h-screen bg-[#e8efe7] text-[#20231f]">
      <ScrollProgress />
      <SiteHeader />

      <section ref={heroRef} className="relative isolate flex min-h-[72vh] items-end overflow-hidden bg-[#26362f] text-white md:min-h-[82vh]">
        <p className="absolute right-5 top-6 z-10 rounded-full bg-black/35 px-3 py-2 text-[9px] uppercase tracking-[0.14em] text-white/85 md:right-10">
          Concept visualisation
        </p>
        <motion.div
          aria-hidden
          style={{ y: bgY }}
          className="absolute inset-x-0 -top-[15%] -z-20 h-[130%]"
        >
          <motion.div
            initial={{ scale: 1.12 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-full w-full"
          >
            <Image
              src={division.image}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
        {division.heroOverlay !== false && (
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
        )}
        <motion.div
          style={{ y: textY }}
          className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-16 md:px-10 md:pb-10 md:pt-20"
        >
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-7 text-[10px] tracking-[.3em] text-white/70"
          >
            VARATECT DIVISION / {division.number}
          </motion.p>
          <h1 className="max-w-5xl text-[clamp(2.75rem,5.6vw,5.5rem)] font-light leading-[.95] tracking-[-.06em]">
            <MaskLine delay={0.15}>{division.name}</MaskLine>
            <MaskLine delay={0.35}>
              <span className="block pt-3 text-[clamp(1.125rem,2vw,1.75rem)] font-light italic tracking-normal text-white/75">
                {division.tagline}
              </span>
            </MaskLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mt-6 max-w-xl text-sm leading-7 text-white/75 md:text-base"
          >
            {division.summary}
          </motion.p>
          <Link
            href="/contact/"
            className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#e8efe7] px-6 py-4 text-[11px] font-medium text-[#26362f] transition-colors hover:bg-[#c5d5bd]"
          >
            Discuss your project <span aria-hidden="true">↗</span>
          </Link>
        </motion.div>
      </section>

      <section className="relative isolate">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-32">
          <motion.div {...fadeUp}>
            <p className="text-[10px] tracking-[.25em] text-neutral-500">A CLOSER LOOK / {division.number}</p>
            <h2 className="mt-6 max-w-sm text-4xl font-light leading-tight tracking-[-.05em] md:text-5xl">A space shaped around <span className="italic">you.</span></h2>
          </motion.div>
          <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.15 }}>
            <p className="text-lg font-light leading-[1.7] tracking-[-.02em] md:text-xl">{division.details}</p>
            <div className="mt-12 border-t border-black/15 pt-8">
              <p className="text-[10px] tracking-[.24em]">WHAT WE OFFER</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {division.includes.map((item, i) => (
                  <motion.div key={item} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="flex gap-4 border-b border-black/10 pb-4">
                    <span className="text-xs text-neutral-400">0{i + 1}</span>
                    <span className="text-sm">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#dfe9df] px-5 py-16 sm:px-8 md:py-20 lg:px-14">
        <div className="mx-auto max-w-[1440px]">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#66785e]">
              A considered process
            </p>
            <h2 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-medium leading-[1.02] tracking-[-0.06em]">
              From a clear brief to a{" "}
              <span className="font-serif font-normal italic text-[#526c4e]">
                thoughtful design.
              </span>
            </h2>
          </motion.div>
          <div className="mt-10 grid border-t border-[#20231f]/20 sm:grid-cols-3">
            {process.map((step) => (
              <article
                key={step.number}
                className="border-b border-[#20231f]/20 py-6 sm:border-b-0 sm:border-r sm:px-5 sm:py-7 sm:first:pl-0 sm:last:border-r-0"
              >
                <span className="text-[10px] font-medium tracking-[0.12em] text-[#526c4e]">
                  {step.number}
                </span>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.03em] md:text-xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-6 text-[#4f574f]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#26362f] px-5 py-20 text-[#f5f3ed] md:px-10 md:py-28">
        <motion.div {...fadeUp} className="mx-auto flex max-w-[1440px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] tracking-[.25em] text-white/50">HAVE A PROJECT IN MIND?</p>
            <h2 className="mt-5 max-w-2xl text-[clamp(2.25rem,4.2vw,4.5rem)] font-light leading-[1.02] tracking-[-.055em]">Let’s shape something <span className="italic text-[#d3b29f]">meaningful.</span></h2>
          </div>
          <Link
            href="/contact/"
            className="w-fit border-b border-white/60 pb-3 text-[10px] tracking-[.2em] transition hover:text-white/60"
          >
            ENQUIRE ABOUT {division.name.toUpperCase()} ↗
          </Link>
        </motion.div>
      </section>

      <SiteFooter />
    </main>
  );
}