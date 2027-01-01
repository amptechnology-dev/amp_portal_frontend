import HeroSection from "./Hero/page";
import AboutSection from "./about/page";
import ContactSection from "./contact/page";
import TeamPage from "./team/page";
import { GallerySmall } from "./gallery/page";
import Faq from "./faq/page";
import NoticeAndAds from "./component/NoticeAndAds";
import Product from "./Products/page";
import DevelopmentSection from "./component/DevelopmentSection";
import RecentProjectsSection from "./component/RecentProjectsSection";
import GoogleReviewsSection from "./component/GoogleReviewsSection";
import ScrollReveal from "./component/ScrollReveal";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ScrollReveal><DevelopmentSection /></ScrollReveal>
      <ScrollReveal><RecentProjectsSection /></ScrollReveal>
      <ScrollReveal><GoogleReviewsSection /></ScrollReveal>
      <ScrollReveal><AboutSection /></ScrollReveal>
      <ScrollReveal><Product /></ScrollReveal>
      {/* <NoticeAndAds /> */}
      <ScrollReveal><GallerySmall /></ScrollReveal>
      <ScrollReveal><TeamPage /></ScrollReveal>
      <ScrollReveal><ContactSection /></ScrollReveal>
      <ScrollReveal><Faq /></ScrollReveal>
    </main>
  );
}
