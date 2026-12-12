"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ProjectBrief = {
  division: string;
  location: string;
  timeline: string;
  area: string;
  name: string;
  email: string;
  phone: string;
};

const initialBrief: ProjectBrief = {
  division: "",
  location: "",
  timeline: "",
  area: "",
  name: "",
  email: "",
  phone: "",
};

const steps = ["Project", "Details", "Your contact"];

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

function formatBrief(brief: ProjectBrief) {
  return [
    "VARATECT PROJECT BRIEF",
    "",
    `Service: ${brief.division || "Not specified"}`,
    `Location: ${brief.location || "Not specified"}`,
    `Timeline: ${brief.timeline || "Not specified"}`,
    `Approximate area: ${brief.area || "Not specified"}`,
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
  const [submitMessage, setSubmitMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

  function updateField(
    field: keyof ProjectBrief,
    value: string,
  ) {
    setBrief((current) => ({ ...current, [field]: value }));
  }

  function nextStep() {
    if (!formRef.current?.reportValidity()) return;
    setStep((current) => Math.min(current + 1, steps.length - 1));
  }

  function submitBrief(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{8,15}$/.test(whatsappNumber)) {
      setSubmitMessage("WhatsApp is not configured. Please contact the studio directly.");
      return;
    }

    const message = encodeURIComponent(formatBrief(brief));
    window.location.assign(`https://wa.me/${whatsappNumber}?text=${message}`);
  }

  return (
    <div className="mx-auto max-w-[1040px] rounded-3xl border border-[#26362f]/10 bg-[#f1f5ef] p-5 shadow-[0_16px_50px_rgba(32,35,31,0.07)] sm:p-8 md:p-10">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#66785e]">
            Your project, your way
          </p>
          <h2 className="mt-3 text-2xl font-medium tracking-[-0.05em] sm:text-3xl">
            {steps[step]}
          </h2>
        </div>
        <p className="text-xs text-[#74756e]">
          Step {step + 1} of {steps.length}
        </p>
      </div>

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

        <ol className="mt-4 grid grid-cols-3 gap-2" aria-label="Project brief steps">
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

        <form ref={formRef} onSubmit={submitBrief} className="mt-8">
          {step === 0 && (
            <fieldset>
              <legend className="text-sm font-medium">
                Which VARATECT team would you like to work with?
              </legend>
              <p className="mt-1 text-xs text-[#74756e]">
                Choose the closest fit. We can help refine it together.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {divisions.map((division) => (
                  <label key={division.name} className="cursor-pointer">
                    <input
                      type="radio"
                      name="division"
                      value={division.name}
                      required
                      checked={brief.division === division.name}
                      onChange={(event) => {
                        updateField("division", event.target.value);
                        setStep(1);
                      }}
                      className="peer sr-only"
                    />
                    <span className="relative block rounded-2xl border border-[#26362f]/10 bg-white/70 p-4 transition-colors peer-checked:border-[#526c4e] peer-checked:bg-[#dfe9df] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#526c4e]">
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full bg-[#526c4e] text-white transition-all duration-200 motion-reduce:transition-none ${
                          brief.division === division.name
                            ? "scale-100 opacity-100"
                            : "scale-75 opacity-0"
                        }`}
                      >
                        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                          <path
                            d="m5 10 3.2 3.2L15 6.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <Image
                        src={division.logo}
                        alt={`${division.name} logo`}
                        width={140}
                        height={50}
                        className="h-8 w-36 object-contain object-left"
                      />
                      <span className="mt-1 block text-xs text-[#74756e]">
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
                  Where is the project?
                </span>
                <input
                  value={brief.location}
                  onChange={(event) =>
                    updateField("location", event.target.value)
                  }
                  placeholder="City or area is enough for now"
                  autoComplete="address-level2"
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none placeholder:text-[#9b9f98] focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>

              <label>
                <span className="text-xs font-medium">
                  When would you like to begin?
                </span>
                <select
                  value={brief.timeline}
                  onChange={(event) =>
                    updateField("timeline", event.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                >
                  <option value="">Not sure yet</option>
                  <option>As soon as possible</option>
                  <option>Within 1–3 months</option>
                  <option>Within 3–6 months</option>
                  <option>More than 6 months</option>
                  <option>Flexible</option>
                </select>
              </label>

              <label>
                <span className="text-xs font-medium">
                  Approximate area <span className="text-[#8b9087]">(optional)</span>
                </span>
                <input
                  value={brief.area}
                  onChange={(event) => updateField("area", event.target.value)}
                  placeholder="For example, 150 m² or 3 bedrooms"
                  className="mt-2 w-full rounded-xl border border-[#26362f]/15 bg-white px-4 py-3 text-sm outline-none placeholder:text-[#9b9f98] focus:border-[#526c4e] focus:ring-2 focus:ring-[#526c4e]/15"
                />
              </label>

            </div>
          )}

          {step === 2 && (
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

          {step > 0 && (
            <div className="mt-8 flex items-center justify-between border-t border-[#26362f]/10 pt-6">
              <button
                type="button"
                onClick={() => setStep((current) => Math.max(current - 1, 0))}
                className="rounded-full px-4 py-3 text-xs font-medium text-[#526c4e] transition-colors hover:bg-[#dfe9df]"
              >
                Back
              </button>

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
                  Continue to WhatsApp
                </button>
              )}
            </div>
          )}
          {submitMessage && (
            <p role="status" className="mt-4 text-sm text-red-700">
              {submitMessage}
            </p>
          )}
        </form>
      </>
    </div>
  );
}
