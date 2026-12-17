import type { Metadata } from "next";
import PageMotion from "@/components/motion/anim";
import { TERMS_OF_USE } from "@/data/site";

export const metadata: Metadata = {
  title: `SUMAN — ${TERMS_OF_USE.title}`,
};

export default function TermsPage() {
  return (
    <PageMotion>
      <main id="top">
        <section className="wrap py-32 md:py-40">
          <h1 className="h2">{TERMS_OF_USE.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/60">
            {TERMS_OF_USE.body}
          </p>
        </section>
      </main>
    </PageMotion>
  );
}
