"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ProjectBrief = {
  division: string;
  spaceType: string;
  location: string;
  area: string;
  priorities: string[];
  vision: string;
  requirements: string;
  name: string;
  email: string;
  phone: string;
};

const initialBrief: ProjectBrief = {
  division: "",
  spaceType: "",
  location: "",
  area: "",
  priorities: [],
  vision: "",
  requirements: "",
  name: "",
  email: "",
  phone: "",
};

const steps = ["Project", "Details", "Your vision", "Your contact"];

const divisions = [
  {
    name: "Vara Pro",
    detail: "Architecture, interiors & consultancy",
    logo: "/images/varapro.png",
  },
  {
    name: "Vara Home",
    detail: "Home planning, interiors & landscape",
    logo: "/images/varahome.png",
  },
  {
    name: "Vara Revive",
    detail: "Renovation, remodelling & restoration",
    logo: "/images/vararevive.png",
  },
  {
    name: "Vara BIZ",
    detail: "Offices, retail & commercial spaces",
    logo: "/images/varabis.png",
  },
];

const priorities = [
  "Natural light",
  "Connection to nature",
  "Flexible spaces",
  "Low maintenance",
  "Accessibility",
  "Brand identity",
  "Family living",
  "Something else",
];

const keralaDistricts = [
  "Alappuzha",
  "Ernakulam",
  "Idukki",
  "Kannur",
  "Kasaragod",
  "Kollam",
  "Kottayam",
  "Kozhikode",
  "Malappuram",
  "Palakkad",
  "Pathanamthitta",
  "Thiruvananthapuram",
  "Thrissur",
  "Wayanad",
];

const projectTypes = [
  "Home Design",
  "Renovation",
  "Commercial Design",
  "Landscape Design",
  "Interior Design",
];

const areaRanges = [
  "1000–2000 sq ft",
  "2000–3000 sq ft",
  "Upto 3000 sq ft",
];

function formatBrief(brief: ProjectBrief) {
  return [
    "VARATECT PROJECT BRIEF",
    "",
    `Service: ${brief.division || "Not specified"}`,
    `Space type: ${brief.spaceType || "Not specified"}`,
    `Project district: ${brief.location || "Not specified"}`,
    `Approximate area: ${brief.area || "Not specified"}`,
    `Priorities: ${brief.priorities.join(", ") || "Not specified"}`,
    "",
    "THE VISION",
    brief.vision || "Not provided",
    "",
    "MUST-HAVES OR CONSTRAINTS",
    brief.requirements || "Not provided",
    "",
    "CONTACT",
    `Name: ${brief.name}`,
    `Email: ${brief.email}`,
    `Phone: ${brief.phone || "Not provided"}`,
  ].join("\n");
}

export default function ProjectBriefWizard({
  initialDivision = "",
}: {
  initialDivision?: string;
}) {
  const [brief, setBrief] = useState(() => ({
    ...initialBrief,
    division: initialDivision,
  }));
  const [step, setStep] = useState(0);
  const [reviewing, setReviewing] = useState(false);
  const [copyMessage, setCopyMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function updateField(
    field: Exclude<keyof ProjectBrief, "priorities">,
    value: string,
  ) {
    setBrief((current) => ({ ...current, [field]: value }));
  }

  function togglePriority(priority: string) {
    setBrief((current) => ({
      ...current,
      priorities: current.priorities.includes(priority)
        ? current.priorities.filter((item) => item !== priority)
        : [...current.priorities, priority],
    }));
  }

  function nextStep() {
    if (!formRef.current?.reportValidity()) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function reviewBrief(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReviewing(true);
    setCopyMessage("");
  }

  async function copyBrief() {
    if (!navigator.clipboard?.writeText) {
      setCopyMessage("Copy isn’t available in this browser. You can open the email draft instead.");
      return;
    }

    try {
      await navigator.clipboard.writeText(formatBrief(brief));
      setCopyMessage("Project brief copied.");
    } catch {
      setCopyMessage("Couldn’t copy the brief. Please use the email draft instead.");
    }
  }

  const emailHref = `mailto:studiovaratect@gmail.com?subject=${encodeURIComponent(
    `Project enquiry — ${brief.division}`,
  )}&body=${encodeURIComponent(formatBrief(brief))}`;
  const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(
    /\D/g,
    "",
  );
  const whatsappHref = /^\d{8,15}$/.test(whatsappNumber)
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formatBrief(brief))}`
    : undefined;

  return (
    <div className="mx-auto max-w-[1040px] rounded-3xl border border-[#26362f]/10 bg-[#f1f5ef] p-5 shadow-[0_16px_50px_rgba(32,35,31,0.07)] sm:p-8 md:p-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#66785e]">
            Your project, your way
          </p>
          <h2 className="mt-3 text-2xl font-medium tracking-[-0.05em] sm:text-3xl">
            {reviewing ? "Review your project brief" : steps[step]}
          </h2>
        </div>
        {!reviewing && (
          <p className="text-xs text-[#74756e]">
            Step {step + 1} of {steps.length}
          </p>
        )}
      </div>

      {!reviewing && (
        <>
          <div
            role="progressbar"
            aria-label="Project brief progress"
            aria-valuemin={1}
            aria-valuemax={steps.length}
            aria-valuenow={step + 1}
            className="mt-6 h-1.5 overflow-hidden rounded-full bg-[#d5dfd3]"
          >
            <div
              className="h-full rounded-full bg-[#526c4e] transition-[width] duration-300"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>

          <ol className="mt-4 grid grid-cols-4 gap-2" aria-label="Project brief steps">
            {steps.map((label, index) => (
              <li
                key={label}
                aria-current={index === step ? "step" : undefined}
                className={`text-[9px] uppercase tracking-[0.08em] sm:text-[10px] ${
                  index <= step ? "text-[#354b37]" : "text-[#92978f]"
                }`}
              >
                <span className="mr-1 font-medium">0{index + 1}</span>
                {label}
              </li>
            ))}
          </ol>
        </>
      )}

      {reviewing ? (
        <div className="mt-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <ReviewCard
              title="Project"
              rows={[
                ["Service", brief.division],
                ["Project type", brief.spaceType],
                ["District", brief.location],
                ["Approximate area", brief.area],
              ]}
              onEdit={() => {
                setReviewing(false);
                setStep(0);
              }}
            />
            <ReviewCard
              title="Vision"
              rows={[
                ["Priorities", brief.priorities.join(", ")],
                ["What matters", brief.vision],
                ["Must-haves", brief.requirements],
              ]}
              onEdit={() => {
                setReviewing(false);
                setStep(2);
              }}
            />
            <ReviewCard
              title="Your contact"
              rows={[
                ["Name", brief.name],
                ["Email", brief.email],
                ["Phone", brief.phone],
              ]}
              onEdit={() => {
                setReviewing(false);
                setStep(3);
              }}
            />
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-[#26362f]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-xs leading-5 text-[#74756e]">
              Your answers stay in this browser until you choose email or
              WhatsApp. Review the draft there and attach plans or inspiration
              images if you have them.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={copyBrief}
                className="rounded-full border border-[#26362f]/20 px-5 py-3 text-xs font-medium text-[#26362f] transition-colors hover:bg-[#dfe9df]"
              >
                Copy brief
              </button>
              <a
                href={emailHref}
                className="rounded-full bg-[#26362f] px-5 py-3 text-center text-xs font-medium text-white transition-colors hover:bg-[#526c4e]"
              >
                Open email draft
              </a>
              {whatsappHref && (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-[#526c4e] px-5 py-3 text-center text-xs font-medium text-white transition-colors hover:bg-[#3f563d]"
                >
                  Send on WhatsApp
                </a>
              )}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-xs text-[#526c4e]">
              {copyMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setReviewing(false);
                setStep(0);
              }}
              className="text-xs text-[#526c4e] underline decoration-[#526c4e]/40 underline-offset-4 hover:decoration-[#526c4e]"
            >
              Edit answers
            </button>
          </div>
        </div>
      ) : (
        <form ref={formRef} onSubmit={reviewBrief} className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="text-sm font-medium">
                Which VARATECT team would you like to work with?
              </legend>
              <p className="mt-1 text-xs text-[#74756e]">
                Choose the closest fit. We can help refine it together.
              </p>
              <div className="mt-5 grid items-stretch gap-3 sm:grid-cols-2">
                {divisions.map((division) => (
                  <label key={division.name} className="division-option h-full cursor-pointer">
                    <input
                      type="radio"
                      name="division"
                      value={division.name}
                      required
                      checked={brief.division === division.name}
                      onChange={(event) =>
                        updateField("division", event.target.value)
                      }
                      className="peer sr-only"
                    />
                    <span className="division-option-card relative flex min-h-[112px] h-full flex-col rounded-2xl border-2 border-[#26362f]/10 bg-white/70 p-4 transition-all duration-200 peer-checked:border-[#526c4e] peer-checked:bg-[#dfe9df] peer-checked:shadow-[0_8px_24px_rgba(82,108,78,0.16)] peer-checked:[&_.division-check]:flex peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#526c4e]">
                      <span
                        aria-hidden="true"
                        className="division-check absolute right-3 top-3 hidden h-6 w-6 items-center justify-center rounded-full bg-[#526c4e] text-white"
                      >
                        <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                          <path
                            d="m5 10 3 3 7-7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="flex h-10 items-center pr-7">
                        <Image
                          src={division.logo}
                          alt={`${division.name} logo`}
                          width={112}
                          height={42}
                          className="h-10 w-[112px] shrink-0 object-contain object-left"
                        />
                      </span>
                      <span className="mt-2 block min-h-[32px] text-xs leading-5 text-[#74756e]">
                        {division.detail}
                      </span>
                    </span>
                  </label>
                ))}
              </div>

            </fieldset>
          )}

          {step === 1 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className="text-xs font-medium">
                  Project district
                </span>
                <select
                  required
                  value={brief.location}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none placeholder:text-[#9b9f98] focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                >
                  <option value="">Choose a district</option>
                  {keralaDistricts.map((district) => (
                    <option key={district}>{district}</option>
                  ))}
                </select>
              </label>

              <label>
                <span className="text-xs font-medium">
                  Project type
                </span>
                <select
                  required
                  value={brief.spaceType}
                  onChange={(event) =>
                    updateField("spaceType", event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                >
                  <option value="">Choose a project type</option>
                  {projectTypes.map((projectType) => (
                    <option key={projectType}>{projectType}</option>
                  ))}
                </select>
              </label>

              <label>
                <span className="text-xs font-medium">
                  Approximate area
                </span>
                <select
                  required
                  value={brief.area}
                  onChange={(event) => updateField("area", event.target.value)}
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                >
                  <option value="">Choose an approximate area</option>
                  {areaRanges.map((areaRange) => (
                    <option key={areaRange}>{areaRange}</option>
                  ))}
                </select>
              </label>
            </div>
          )}

          {step === 2 && (
            <div>
              <fieldset>
                <legend className="text-sm font-medium">
                  What matters most in your space?
                </legend>
                <p className="mt-1 text-xs text-[#74756e]">
                  Pick any that feel right. You can add your own thoughts below.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {priorities.map((priority) => {
                    const selected = brief.priorities.includes(priority);
                    return (
                      <button
                        key={priority}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => togglePriority(priority)}
                        className={`rounded-full border px-4 py-2.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#526c4e] ${
                          selected
                            ? "border-[#526c4e] bg-[#526c4e] text-white"
                            : "border-[#26362f]/15 bg-white/70 text-[#3d443d] hover:bg-[#dfe9df]"
                        }`}
                      >
                        {priority}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <label className="mt-7 block">
                <span className="text-xs font-medium">
                  Tell us about your vision
                </span>
                <span className="mt-1 block text-xs leading-5 text-[#74756e]">
                  What should the space feel like? What would you like it to do
                  for you?
                </span>
                <textarea
                  value={brief.vision}
                  onChange={(event) => updateField("vision", event.target.value)}
                  maxLength={700}
                  rows={4}
                  placeholder="Share whatever is on your mind—even if your ideas are still taking shape."
                  className="mt-2 w-full resize-y rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm leading-6 outline-none placeholder:text-[#9b9f98] focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>

              <label className="mt-5 block">
                <span className="text-xs font-medium">
                  Must-haves or things to work around{" "}
                  <span className="text-[#8b9087]">(optional)</span>
                </span>
                <textarea
                  value={brief.requirements}
                  onChange={(event) =>
                    updateField("requirements", event.target.value)
                  }
                  maxLength={500}
                  rows={3}
                  placeholder="Existing features, practical needs, accessibility, or inspiration links."
                  className="mt-2 w-full resize-y rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm leading-6 outline-none placeholder:text-[#9b9f98] focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>
            </div>
          )}

          {step === 3 && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label>
                <span className="text-xs font-medium">Your name</span>
                <input
                  required
                  value={brief.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  autoComplete="name"
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>
              <label>
                <span className="text-xs font-medium">Email address</span>
                <input
                  required
                  type="email"
                  value={brief.email}
                  onChange={(event) => updateField("email", event.target.value)}
                  autoComplete="email"
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>
              <label className="sm:col-span-2">
                <span className="text-xs font-medium">
                  Phone number <span className="text-[#8b9087]">(optional)</span>
                </span>
                <input
                  type="tel"
                  value={brief.phone}
                  onChange={(event) => updateField("phone", event.target.value)}
                  autoComplete="tel"
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>
              <p className="sm:col-span-2 text-xs leading-5 text-[#74756e]">
                We’ll use these details only to help the team follow up about
                this project.
              </p>
            </div>
          )}

          <div className="mt-8 flex items-center justify-between border-t border-[#26362f]/10 pt-6">
            {step > 0 ? (
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(current - 1, 0))}
                className="rounded-full px-4 py-3 text-xs font-medium text-[#526c4e] transition-colors hover:bg-[#dfe9df]"
              >
                Back
              </button>
            ) : (
              <span />
            )}

            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="rounded-full bg-[#26362f] px-6 py-3.5 text-xs font-medium text-white transition-colors hover:bg-[#526c4e]"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                className="rounded-full bg-[#26362f] px-6 py-3.5 text-xs font-medium text-white transition-colors hover:bg-[#526c4e]"
              >
                Review your brief
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function ReviewCard({
  title,
  rows,
  onEdit,
}: {
  title: string;
  rows: [string, string][];
  onEdit: () => void;
}) {
  return (
    <section className="rounded-2xl border border-[#26362f]/10 bg-white/70 p-5">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-sm font-medium">{title}</h3>
        <button
          type="button"
          onClick={onEdit}
          className="text-[10px] font-medium text-[#526c4e] underline decoration-[#526c4e]/40 underline-offset-4 hover:decoration-[#526c4e]"
        >
          Edit
        </button>
      </div>
      <dl className="mt-4 space-y-3">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt className="text-[10px] uppercase tracking-[0.08em] text-[#858a82]">
              {label}
            </dt>
            <dd className="mt-1 whitespace-pre-wrap break-words text-xs leading-5 text-[#414740]">
              {value || "Not provided"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
