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
    "Ang buong kwento ng REBOLUZYON: ang lihim na kasunduan sa COMPLIANCE-7, ang korapsyon sa likod ng Ayuda Para sa Bayan, si VP Sarita, si Pilo, at ang pagbagsak ng Pilipinas.",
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
