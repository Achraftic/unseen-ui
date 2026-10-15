import type { SkeletonProps } from "./types";
import {
  CardInvertedSkeleton,
  CardJobSkeleton,
  CardMasterSkeleton,
  CardOrderReceiptSkeleton,
  CardWithHoverSkeleton,
  TemplateCard01Skeleton,
  CardServices01Skeleton,
  CardSpotlightSkeleton,
  CardStat01Skeleton,
  CardSocialProfileSkeleton,
  CardDefaultSkeleton,
} from "./card-skeletons";
import {
  AiModelSelector01Skeleton,
  Chat02Skeleton,
  ChatAssistant01Skeleton,
  PromptInput01Skeleton,
  FloatingChatButtonSkeleton,
  ChatDefaultSkeleton,
} from "./chat-skeletons";
import {
  LoginGradientSkeleton,
  LoginWithEmailSkeleton,
  AuthCard01Skeleton,
  ForgotPassword01Skeleton,
  LoginDefaultSkeleton,
} from "./login-skeletons";
import {
  Sidebar01Skeleton,
  SidebarDashboard01Skeleton,
  Header01Skeleton,
  Header02Skeleton,
  Header03Skeleton,
  HeaderNotifications01Skeleton,
} from "./nav-skeletons";
import {
  ButtonCollection01Skeleton,
  ButtonAuroraSkeleton,
  ButtonTactileGradientSkeleton,
  ButtonFrostedGlassSkeleton,
  ButtonAmbientRadiantSkeleton,
  ButtonSoftDestructiveSkeleton,
  ButtonTactileWrapPillSkeleton,
  ButtonSolarBeamSkeleton,
  ButtonEditorialPillSkeleton,
} from "./button-skeletons";
import {
  ContactForm01Skeleton,
  MultiSelect01Skeleton,
  OtpFormSkeleton,
  JobOnboardingFormSkeleton,
  DropzoneForm01Skeleton,
} from "./form-skeletons";
import {
  VideoDialog01Skeleton,
  Features01Skeleton,
  FeatureGrid01Skeleton,
  Hero01Skeleton,
  Pricing01Skeleton,
  Pricing02Skeleton,
  Pricing03Skeleton,
  Pricing04Skeleton,
  TechMarquee01Skeleton,
} from "./marketing-skeletons";
import {
  Faq01Skeleton,
  Faq02Skeleton,
  Faq03Skeleton,
  Table01Skeleton,
  Team01Skeleton,
  Testimonials01Skeleton,
  Testimonials02Skeleton,
  Testimonials03Skeleton,
  Timeline01Skeleton,
} from "./content-skeletons";
import { Footer01Skeleton, Footer02Skeleton, FooterDefaultSkeleton } from "./footer-skeletons";
import {
  NotFound01Skeleton,
  NotFound02Skeleton,
  NotFound03Skeleton,
  NotFound04Skeleton,
  NotFoundDefaultSkeleton,
} from "./not-found-skeletons";
import { DotmatesCollectionSkeleton, DotmateSingleSkeleton } from "./dotmates-skeletons";

export type { SkeletonProps };

export function CategorySkeleton({ name, category = "", className = "" }: SkeletonProps) {
  const normalizedName = (name || "").toLowerCase().trim();
  const normalizedCat = (category || "").toLowerCase().trim();

  // 1. Specific component skeletons
  switch (normalizedName) {
    // ---------------- CARD CATEGORY ----------------
    case "card-inverted":
      return <CardInvertedSkeleton className={className} />;
    case "card-job":
      return <CardJobSkeleton className={className} />;
    case "card-master":
      return <CardMasterSkeleton className={className} />;
    case "card-order-receipt":
      return <CardOrderReceiptSkeleton className={className} />;
    case "card-with-hover":
      return <CardWithHoverSkeleton className={className} />;
    case "template-card-01":
      return <TemplateCard01Skeleton className={className} />;
    case "card-services-01":
      return <CardServices01Skeleton className={className} />;
    case "card-spotlight":
      return <CardSpotlightSkeleton className={className} />;
    case "card-stat-01":
      return <CardStat01Skeleton className={className} />;
    case "card-social-profile":
      return <CardSocialProfileSkeleton className={className} />;

    // ---------------- AI ELEMENTS / CHAT CATEGORY ----------------
    case "ai-model-selector-01":
      return <AiModelSelector01Skeleton className={className} />;
    case "chat-02":
      return <Chat02Skeleton className={className} />;
    case "chat-assistant-01":
      return <ChatAssistant01Skeleton className={className} />;
    case "prompt-input-01":
      return <PromptInput01Skeleton className={className} />;
    case "floating-chat-button":
      return <FloatingChatButtonSkeleton className={className} />;

    // ---------------- AUTH CATEGORY ----------------
    case "login-gradient":
      return <LoginGradientSkeleton className={className} />;
    case "login-with-email":
      return <LoginWithEmailSkeleton className={className} />;
    case "auth-card-01":
      return <AuthCard01Skeleton className={className} />;
    case "forgot-password-01":
      return <ForgotPassword01Skeleton className={className} />;

    // ---------------- NAVIGATION CATEGORY ----------------
    case "sidebar-01":
      return <Sidebar01Skeleton className={className} />;
    case "sidebar-dashboard-01":
      return <SidebarDashboard01Skeleton className={className} />;
    case "header-01":
      return <Header01Skeleton className={className} />;
    case "header-02":
      return <Header02Skeleton className={className} />;
    case "header-03":
      return <Header03Skeleton className={className} />;
    case "header-notifications-01":
      return <HeaderNotifications01Skeleton className={className} />;

    // ---------------- FAQS & FORMS CATEGORY ----------------
    case "faq-01":
      return <Faq01Skeleton className={className} />;
    case "faq-02":
      return <Faq02Skeleton className={className} />;
    case "faq-03":
      return <Faq03Skeleton className={className} />;
    case "contact-form-01":
      return <ContactForm01Skeleton className={className} />;
    case "multi-select-01":
      return <MultiSelect01Skeleton className={className} />;
    case "otp-form":
      return <OtpFormSkeleton className={className} />;
    case "job-onboarding-form":
      return <JobOnboardingFormSkeleton className={className} />;
    case "dropzone-form-01":
      return <DropzoneForm01Skeleton className={className} />;

    // ---------------- BUTTONS CATEGORY ----------------
    case "button-collection-01":
      return <ButtonCollection01Skeleton className={className} />;
    case "button-aurora":
      return <ButtonAuroraSkeleton className={className} />;
    case "button-tactile-gradient":
      return <ButtonTactileGradientSkeleton className={className} />;
    case "button-frosted-glass":
      return <ButtonFrostedGlassSkeleton className={className} />;
    case "button-ambient-radiant":
      return <ButtonAmbientRadiantSkeleton className={className} />;
    case "button-soft-destructive":
      return <ButtonSoftDestructiveSkeleton className={className} />;
    case "button-tactile-wrap-pill":
      return <ButtonTactileWrapPillSkeleton className={className} />;
    case "button-solar-beam":
      return <ButtonSolarBeamSkeleton className={className} />;
    case "button-editorial-pill":
      return <ButtonEditorialPillSkeleton className={className} />;

    // ---------------- MARKETING & DISPLAY ----------------
    case "video-dialog-01":
      return <VideoDialog01Skeleton className={className} />;
    case "features-01":
      return <Features01Skeleton className={className} />;
    case "feature-grid-01":
      return <FeatureGrid01Skeleton className={className} />;
    case "hero-01":
      return <Hero01Skeleton className={className} />;
    case "pricing-01":
      return <Pricing01Skeleton className={className} />;
    case "pricing-02":
      return <Pricing02Skeleton className={className} />;
    case "pricing-03":
      return <Pricing03Skeleton className={className} />;
    case "pricing-04":
      return <Pricing04Skeleton className={className} />;
    case "tech-marquee-01":
      return <TechMarquee01Skeleton className={className} />;
    case "timeline-01":
      return <Timeline01Skeleton className={className} />;
    case "table-01":
      return <Table01Skeleton className={className} />;
    case "team-01":
      return <Team01Skeleton className={className} />;
    case "testimonials-01":
      return <Testimonials01Skeleton className={className} />;
    case "testimonials-02":
      return <Testimonials02Skeleton className={className} />;
    case "testimonials-03":
      return <Testimonials03Skeleton className={className} />;

    // ---------------- FOOTER CATEGORY ----------------
    case "footer-01":
      return <Footer01Skeleton className={className} />;
    case "footer-02":
      return <Footer02Skeleton className={className} />;

    // ---------------- NOT FOUND CATEGORY ----------------
    case "not-found-01":
      return <NotFound01Skeleton className={className} />;
    case "not-found-02":
      return <NotFound02Skeleton className={className} />;
    case "not-found-03":
      return <NotFound03Skeleton className={className} />;
    case "not-found-04":
      return <NotFound04Skeleton className={className} />;

    // ---------------- DOTMATES CATEGORY ----------------
    case "dotmates-collection":
      return <DotmatesCollectionSkeleton className={className} />;
    case "dotmate-pip":
    case "dotmate-bea":
    case "dotmate-juno":
    case "dotmate-kai":
    case "dotmate-lio":
    case "dotmate-moss":
    case "dotmate-nova":
    case "dotmate-otto":
    case "dotmate-rex":
    case "dotmate-zuri":
      return <DotmateSingleSkeleton className={className} />;
  }

  // 2. Fallback by Category if block name wasn't matched
  switch (normalizedCat) {
    case "auth":
    case "login":
      return <LoginDefaultSkeleton className={className} />;
    case "ai-elements":
    case "chat":
      return <ChatDefaultSkeleton className={className} />;
    case "dotmates":
      return <DotmatesCollectionSkeleton className={className} />;
    case "footer":
      return <FooterDefaultSkeleton className={className} />;
    case "not-found":
      return <NotFoundDefaultSkeleton className={className} />;
    case "buttons":
      return <ButtonCollection01Skeleton className={className} />;
    default:
      return <CardDefaultSkeleton className={className} />;
  }
}
