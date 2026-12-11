import GuestOwnerTestimonialsSection from "@/components/GuestOwnerTestimonialsSection";
import {
  ACEHOST_AIRBNB_PROFILE_URL,
  LIST_PROPERTY_TESTIMONIALS,
} from "@/data/listPropertyContent";

export default function ListPropertyTestimonialsSection() {
  return (
    <GuestOwnerTestimonialsSection
      testimonials={LIST_PROPERTY_TESTIMONIALS}
      source="airbnb"
      title="What owners and guests say"
      footerLink={{
        helperText: "See every review on Airbnb.",
        href: ACEHOST_AIRBNB_PROFILE_URL,
        label: "All Airbnb reviews",
      }}
    />
  );
}
