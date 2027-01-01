import HeroSection from "./Hero/page";
import AboutSection from "./about/page";
import ContactSection from "./contact/page";
import TeamPage from "./team/page";
import { GallerySmall } from "./gallery/page";
import Faq from "./faq/page";
// import NoticeAndAds from "./component/NoticeAndAds";
import Product from "./Products/page";
import DevelopmentSection from "./component/DevelopmentSection";
import RecentProjectsSection from "./component/RecentProjectsSection";
import GoogleReviewsSection from "./component/GoogleReviewsSection";
import ScrollReveal from "./component/ScrollReveal";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ScrollReveal>
        <DevelopmentSection />
      </ScrollReveal>

      {/* Header er "Projects" ekhane ashbe */}
      <div id="projects">
        <ScrollReveal>
          <RecentProjectsSection />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <GoogleReviewsSection />
      </ScrollReveal>
      <ScrollReveal>
        <AboutSection />
      </ScrollReveal>

      {/* Header er "Services" ekhane (More Services) ashbe */}
      <ScrollReveal>
        <Product />
      </ScrollReveal>

      {/* <NoticeAndAds /> */}

      {/* Header er "Gallery" ekhane ashbe */}
      <div id="gallery">
        <ScrollReveal>
          <GallerySmall />
        </ScrollReveal>
      </div>

      <ScrollReveal>
        <TeamPage />
      </ScrollReveal>
      <ScrollReveal>
        <ContactSection />
      </ScrollReveal>
      <ScrollReveal>
        <Faq />
      </ScrollReveal>
    </main>
  );
}
