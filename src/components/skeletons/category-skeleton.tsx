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
  ImageFolderSkeleton,
  CardDefaultSkeleton,
} from "./card-skeletons";
import {
  AiModelSelector01Skeleton,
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
import { ButtonCollection01Skeleton } from "./button-skeletons";
import {
  ContactForm01Skeleton,
  MultiSelect01Skeleton,
  OtpFormSkeleton,
  JobOnboardingFormSkeleton,
  DropzoneForm01Skeleton,
  PasswordStrengthSkeleton,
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
  TableProductsSkeleton,
  TableCrmSkeleton,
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
    case "article-card":
      return <TemplateCard01Skeleton className={className} />;
    case "services-grid":
      return <CardServices01Skeleton className={className} />;
    case "card-spotlight":
      return <CardSpotlightSkeleton className={className} />;
    case "stat-card":
      return <CardStat01Skeleton className={className} />;
    case "card-social-profile":
      return <CardSocialProfileSkeleton className={className} />;
    case "image-folder":
      return <ImageFolderSkeleton className={className} />;

    // ---------------- AI ELEMENTS / CHAT CATEGORY ----------------
    case "ai-model-selector":
      return <AiModelSelector01Skeleton className={className} />;
    case "ai-chat-workspace":
      return <ChatAssistant01Skeleton className={className} />;
    case "ai-chat-thread":
      return <PromptInput01Skeleton className={className} />;
    case "floating-chat-button":
      return <FloatingChatButtonSkeleton className={className} />;

    // ---------------- AUTH CATEGORY ----------------
    case "login-gradient":
      return <LoginGradientSkeleton className={className} />;
    case "login-with-email":
      return <LoginWithEmailSkeleton className={className} />;
    case "auth-shell":
      return <AuthCard01Skeleton className={className} />;
    case "forgot-password":
      return <ForgotPassword01Skeleton className={className} />;

    // ---------------- NAVIGATION CATEGORY ----------------
    case "app-sidebar":
      return <Sidebar01Skeleton className={className} />;
    case "admin-dashboard-layout":
      return <SidebarDashboard01Skeleton className={className} />;
    case "floating-pill-header":
      return <Header01Skeleton className={className} />;
    case "unified-navbar":
      return <Header02Skeleton className={className} />;
    case "dual-capsule-header":
      return <Header03Skeleton className={className} />;
    case "notification-center":
      return <HeaderNotifications01Skeleton className={className} />;

    // ---------------- FAQS & FORMS CATEGORY ----------------
    case "accordion-faq":
      return <Faq01Skeleton className={className} />;
    case "split-faq":
      return <Faq02Skeleton className={className} />;
    case "editorial-faq":
      return <Faq03Skeleton className={className} />;
    case "contact-form":
      return <ContactForm01Skeleton className={className} />;
    case "developer-profile-form":
      return <MultiSelect01Skeleton className={className} />;
    case "otp-form":
      return <OtpFormSkeleton className={className} />;
    case "job-onboarding-form":
      return <JobOnboardingFormSkeleton className={className} />;
    case "project-brief-form":
      return <DropzoneForm01Skeleton className={className} />;
    case "password-strength":
      return <PasswordStrengthSkeleton className={className} />;

    // ---------------- BUTTONS CATEGORY ----------------
    case "button-collection":
    case "button-aurora":
    case "button-tactile-gradient":
    case "button-frosted-glass":
    case "button-ambient-radiant":
    case "button-soft-destructive":
    case "button-tactile-wrap-pill":
    case "button-solar-beam":
    case "button-grayless":
    case "button-editorial-pill":
    case "button-social-auth":
    case "button-blurred-triangles":
      return <ButtonCollection01Skeleton className={className} />;

    // ---------------- MARKETING & DISPLAY ----------------
    case "video-dialog":
      return <VideoDialog01Skeleton className={className} />;
    case "feature-cards-grid":
      return <Features01Skeleton className={className} />;
    case "glow-feature-grid":
      return <FeatureGrid01Skeleton className={className} />;
    case "saas-hero":
      return <Hero01Skeleton className={className} />;
    case "subscription-pricing":
      return <Pricing01Skeleton className={className} />;
    case "saas-pricing":
      return <Pricing02Skeleton className={className} />;
    case "hardware-pricing":
      return <Pricing03Skeleton className={className} />;
    case "capsule-pricing":
      return <Pricing04Skeleton className={className} />;
    case "tech-marquee":
      return <TechMarquee01Skeleton className={className} />;
    case "career-timeline":
      return <Timeline01Skeleton className={className} />;
    case "table-products":
    case "table-01":
      return <TableProductsSkeleton className={className} />;
    case "table-crm":
      return <TableCrmSkeleton className={className} />;
    case "team-01":
      return <Team01Skeleton className={className} />;
    case "testimonial-grid":
      return <Testimonials01Skeleton className={className} />;
    case "testimonial-masonry":
      return <Testimonials02Skeleton className={className} />;
    case "testimonial-carousel":
      return <Testimonials03Skeleton className={className} />;

    // ---------------- FOOTER CATEGORY ----------------
    case "studio-footer":
      return <Footer01Skeleton className={className} />;
    case "portfolio-footer":
      return <Footer02Skeleton className={className} />;

    // ---------------- NOT FOUND CATEGORY ----------------
    case "not-found-slanted":
      return <NotFound01Skeleton className={className} />;
    case "not-found-dashboard":
      return <NotFound02Skeleton className={className} />;
    case "not-found-sky-glow":
      return <NotFound03Skeleton className={className} />;
    case "not-found-outlined":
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
