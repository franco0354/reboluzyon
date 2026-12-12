import { AosInit } from "@/components/aos-init";
import { HomeContent } from "@/components/home-content";
import { PageTransition } from "@/components/page-transition";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { SmoothScroll } from "@/components/smooth-scroll";

export default function Home() {
  return (
    <>
      <AosInit />
      <SmoothScroll />
      <SiteNav />

      <PageTransition>
        <HomeContent />
        <SiteFooter />
      </PageTransition>
    </>
  );
}
