import type { Metadata } from "next";
import { AosInit } from "@/components/aos-init";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";
import { StoryContent } from "@/components/story-content";

export const metadata: Metadata = {
  title: "Story — Case File: Proyekto Bigas | REBOLUZYON",
  description:
    "Ang buong kathang-isip na kwento ng REBOLUZYON: ang lihim na kontrata sa COMPLIANCE-7, ang Proyektong Bigas ng Luzania Civil Relief Directorate, si Dr. Lira Vergara, si Kael, at ang pagbagsak ng Lungsod ng Silangan.",
};

export default function StoryPage() {
  return (
    <>
      <AosInit />
      <SmoothScroll />
      <SiteNav />

      <PageTransition>
        <StoryContent />
        <SiteFooter />
      </PageTransition>
    </>
  );
}
