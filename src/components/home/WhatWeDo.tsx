import Image from "next/image";
import Link from "next/link";
import { MergeArrowIcon } from "@/components/icons";

const redhat = { fontFamily: "var(--font-redhat), Arial, sans-serif" };
const playfair = {
  fontFamily: "var(--font-playfair), Georgia, serif",
  fontStyle: "italic" as const,
};

const services = [
  {
    title: (
      <>
        UI/UX <span style={playfair}>Design</span>
      </>
    ),
    text: "UI/UX Design, App Design, Website Design, Dashboard Design, Wireframing & Prototyping, Interaction Design, and Product Design.",
  },
  {
    title: "Web Development",
    text: "Frontend Development, Backend Development, Full Stack Solutions, Mobile App Development, Custom Web Applications, API Integration.",
  },
  {
    title: "Logo & Branding",
    text: "Logo Design, Full Branding, Business Branding, 3d logo, Custom Logo, Visual Identity, Brand Strategy, Social Media Branding, and Brand Guidelines.",
  },
  {
    title: "Webflow & Framer",
    text: "Custom Webflow Websites, Webflow Plugin, Framer Prototypes, Framer Material, Framer App, CMS Integration, Rapid Development.",
  },
];

const rows = [
  [
    { src: "/what-we-do/monksmeet.avif", alt: "MonksMeet scheduling website" },
    { src: "/what-we-do/fintech.avif", alt: "Fintech card app" },
  ],
  [
    { src: "/what-we-do/analytics.avif", alt: "Analytics dashboard" },
    { src: "/what-we-do/klub.avif", alt: "Klub restaurant deals website" },
  ],
  [
    { src: "/what-we-do/startio-brand.avif", alt: "Startio brand identity" },
    { src: "/what-we-do/startio-icon.avif", alt: "Startio app icon" },
  ],
  [
    { src: "/what-we-do/design-experiences.avif", alt: "Design for Experiences 2025" },
    { src: "/what-we-do/agency-website.avif", alt: "Agency website" },
  ],
];

function cardContent(service: (typeof services)[0], isFirst: boolean) {
  return (
    <>
      <h3
        className={`${
          isFirst ? "w-[245px] whitespace-nowrap" : "w-fit"
        } text-[2.5rem] leading-[1.2] font-bold text-[#fafafa]`}
        style={redhat}
      >
        {service.title}
      </h3>
      <div className="my-4 h-px w-full bg-[linear-gradient(90deg,#43009d,#180037)]" />
      <p className="mb-7 w-full text-base leading-normal text-[#d4d4d4]">
        {service.text}
      </p>
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-base font-bold tracking-[0.02rem] text-[#a87fff]"
      >
        See More
        <MergeArrowIcon size={20} />
      </Link>
    </>
  );
}

export default function WhatWeDo() {
  return (
    <section className="overflow-hidden rounded-[1.25rem] bg-[#0a0a0a] px-5 py-[60px] text-[#333333] md:px-8 md:py-20 lg:px-[94px] lg:py-[100px] lg:rounded-[2rem]">
      <div className="mx-auto w-full max-w-[1252px]">
        <div className="flex flex-col gap-14">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit items-center rounded-[24px] border border-[#28e485] px-3 py-1 text-base font-normal text-[#1fb268]">
              What We Do
            </span>
            <h2
              className="text-[2rem] leading-[1.2] font-bold text-[#fafafa] md:text-[3rem]"
              style={redhat}
            >
              We Design <em style={playfair}>Brands</em> That{" "}
              <em style={playfair}>Speak</em> to Audiences
            </h2>
          </div>

          <div className="grid lg:grid-cols-[24.75rem_minmax(0,1fr)] lg:gap-x-8">
            <div className="sticky top-[20vh] h-[580px] w-full self-start">
              {services.map((service, index) =>
                index === 0 ? (
                  <div
                    key={index}
                    className="flex h-[327px] flex-col items-start justify-center"
                  >
                    {cardContent(service, true)}
                  </div>
                ) : (
                  <div
                    key={index}
                    className="absolute left-0 top-[327px] w-[396px] flex h-[327px] flex-col items-start justify-start"
                  >
                    {cardContent(service, false)}
                  </div>
                ),
              )}
            </div>

            <div className="flex flex-col gap-[50px]">
              {rows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  className="flex flex-col gap-[22px] sm:grid sm:grid-cols-2 sm:gap-8 sm:min-h-[680px]"
                >
                  {row.map((image, imageIndex) => (
                    <div
                      key={image.src}
                      className={`relative h-[18.75rem] w-full overflow-hidden rounded-lg bg-black p-[0.4px] sm:h-[34.75rem] sm:max-w-[24.75rem] ${
                        imageIndex === 1 ? "sm:mt-[7.5rem]" : ""
                      }`}
                    >
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width: 639px) 100vw, (max-width: 1024px) 45vw, 396px"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center">
            <a
              href="#contact"
              className="inline-flex h-14 items-center gap-2 rounded-lg bg-[linear-gradient(#592db5_25%,#7d40ff)] px-8 text-base font-bold text-[#fafafa] shadow-[inset_0_0.1rem_0.1875rem_#ffffffb8] transition-opacity hover:opacity-90"
            >
              Book a Call
              <MergeArrowIcon size={24} className="text-[#ececec]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
