import GuestOwnerTestimonialsSection from "@/components/GuestOwnerTestimonialsSection";
import {
  GOOGLE_REVIEWS_URL,
  HOMEPAGE_TESTIMONIALS,
} from "@/data/homepageTestimonials";

export default function Testimonials() {
  return (
    <GuestOwnerTestimonialsSection
      testimonials={HOMEPAGE_TESTIMONIALS}
      source="google"
      title="Guest reviews"
      footerLink={{
        helperText: "See every review on Google.",
        href: GOOGLE_REVIEWS_URL,
        label: "All Google reviews",
      }}
    />
  );
}
