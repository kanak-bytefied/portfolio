import type { Metadata } from "next";
import PageMotion from "@/components/motion/anim";
import { PRIVACY_POLICY } from "@/data/site";

export const metadata: Metadata = {
  title: `SUMAN — ${PRIVACY_POLICY.title}`,
};

export default function PrivacyPolicyPage() {
  return (
    <PageMotion>
      <main id="top">
        <section className="wrap py-32 md:py-40">
          <h1 className="h2">{PRIVACY_POLICY.title}</h1>
          <p className="mt-6 max-w-2xl text-lg text-white/60">
            {PRIVACY_POLICY.body}
          </p>
        </section>
      </main>
    </PageMotion>
  );
}
