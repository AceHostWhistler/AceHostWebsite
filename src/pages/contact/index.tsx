import React, { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import PageCoverBackground from "@/components/PageCoverBackground";
import {
  Phone,
  Mail,
  ArrowRight,
  MapPin,
} from "lucide-react";
import Head from "next/head";
import Link from "next/link";
import { buildLocalBusinessSchema } from "@/lib/seo/schema";
import GuestySearchWidget from "@/components/GuestySearchWidget";

const SERVICE_LINKS = [
  {
    href: "/properties",
    label: "Luxury vacation rentals",
    note: "Homes and chalets in Whistler",
  },
  {
    href: "/list-property",
    label: "Property management",
    note: "For Whistler homeowners",
  },
  {
    href: "/concierge-service",
    label: "VIP concierge",
    note: "Chefs, transfers, and more",
  },
] as const;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    inquiryType: "Property Rental",
    dates: "",
    propertyInterest: "",
    guests: "",
    propertyAddress: "",
    budget: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [formType, setFormType] = useState<"traveler" | "propertyManagement">("traveler");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormTypeChange = (type: "traveler" | "propertyManagement") => {
    setFormType(type);
    // Update inquiry type based on form selection
    setFormData(prev => ({
      ...prev,
      inquiryType: type === "traveler" ? "Property Rental" : "Property Management"
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitSuccess(false);
    setSubmitError(false);
    setStatusMessage("");

    try {
      console.log("Submitting form data:", formData);
      
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("Response status:", response.status);
      
      // Get the response data
      let data;
      try {
        data = await response.json();
        console.log("Response data:", data);
      } catch (e) {
        console.error("Failed to parse response:", e);
        setSubmitError(true);
        setStatusMessage("Failed to parse server response. Please contact us directly.");
        return;
      }

      if (!response.ok) {
        const errorMessage = data?.error || "Network response was not ok";
        console.error("Form submission error:", errorMessage, data?.details);
        setSubmitError(true);
        setStatusMessage(data?.error || "There was an error sending your message.");
        return;
      }

      // Success! Show message from API if available
      setSubmitSuccess(true);
      setStatusMessage(data?.message || "Thank you for your message! We'll get back to you soon.");
      
      // Clear form data on success
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
        inquiryType: formType === "traveler" ? "Property Rental" : "Property Management",
        dates: "",
        propertyInterest: "",
        guests: "",
        propertyAddress: "",
        budget: "",
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError(true);
      setStatusMessage("There was an error connecting to our server. Please email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Head>
        <title>Contact Us | AceHost Whistler</title>
        <meta
          name="description"
          content="Get in touch with AceHost Whistler for luxury property management services, vacation rentals, and VIP concierge services in Whistler."
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildLocalBusinessSchema()),
          }}
        />
      </Head>

      <div className="min-h-screen bg-white font-sans text-stone-950 antialiased">
        <Navigation transparent currentPage="/contact" />

        <main>
          <section className="relative overflow-hidden text-white">
            <PageCoverBackground src="/photos/homepage/pm/cedars full res.jpg" />

            <div className="relative z-10 w-full px-4 pb-10 pt-24 sm:px-6 sm:pb-12 lg:px-8">
              <div className="mx-auto max-w-7xl">
                <h1 className="mb-4 max-w-3xl text-3xl font-semibold tracking-tight leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
                  Contact us
                </h1>
                <p className="mb-6 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                  Get in touch with our team for luxury property management services,
                  vacation rentals, and VIP concierge in Whistler.
                </p>

                <div className="mb-6 flex flex-wrap gap-2">
                  <a
                    href="mailto:ben@acehost.ca"
                    className="inline-flex items-center rounded-none border border-black/50 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white"
                  >
                    ben@acehost.ca
                  </a>
                  <a
                    href="tel:+16047648919"
                    className="inline-flex items-center rounded-none border border-black/50 bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-white"
                  >
                    +1 604 764 8919
                  </a>
                </div>

                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-stone-950 transition-colors hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-stone-950"
                >
                  Send a message
                </a>
              </div>
            </div>
          </section>

          <section className="border-b border-stone-200 bg-stone-50 py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <GuestySearchWidget
                airbnbLinksPosition="hidden"
                title="Book a stay"
                description="Search your dates for live availability and prices, then check out with Stripe. Prefer to talk it through? Send a message below."
              />
            </div>
          </section>

          <section className="bg-white py-14 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
                <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
                  <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                    AceHost Whistler
                  </p>
                  <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:text-4xl">
                    Get in touch
                  </h2>

                  <div className="mb-10">
                    <a
                      href="mailto:ben@acehost.ca"
                      className="flex items-start gap-4 border-b border-stone-200 py-5 transition-colors hover:border-stone-900"
                    >
                      <Mail className="mt-1 h-4 w-4 shrink-0 text-stone-950" />
                      <span>
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                          Email
                        </span>
                        <span className="block text-lg font-medium tracking-tight text-stone-950">
                          ben@acehost.ca
                        </span>
                      </span>
                    </a>
                    <a
                      href="tel:+16047648919"
                      className="flex items-start gap-4 border-b border-stone-200 py-5 transition-colors hover:border-stone-900"
                    >
                      <Phone className="mt-1 h-4 w-4 shrink-0 text-stone-950" />
                      <span>
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                          Call
                        </span>
                        <span className="block text-lg font-medium tracking-tight text-stone-950">
                          +1 604 764 8919
                        </span>
                      </span>
                    </a>
                    <div className="flex items-start gap-4 border-b border-stone-200 py-5">
                      <MapPin className="mt-1 h-4 w-4 shrink-0 text-stone-950" />
                      <span>
                        <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                          Based in
                        </span>
                        <span className="block text-lg font-medium tracking-tight text-stone-950">
                          Whistler, British Columbia
                        </span>
                      </span>
                    </div>
                  </div>

                  <div className="mb-10 space-y-2">
                    {SERVICE_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="group flex items-center justify-between gap-4 border border-stone-200 px-4 py-3.5 transition-colors hover:border-stone-900"
                      >
                        <span>
                          <span className="block text-sm font-semibold tracking-tight text-stone-950">
                            {item.label}
                          </span>
                          <span className="mt-0.5 block text-[13px] text-stone-500">
                            {item.note}
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-stone-400 transition-colors group-hover:text-stone-950" />
                      </Link>
                    ))}
                  </div>

                  <div>
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-stone-500">
                      Follow us
                    </p>
                    <div className="flex gap-2">
                      <a
                        href="https://www.instagram.com/acehost_whistler/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-950 transition-colors hover:border-stone-900 hover:bg-stone-950 hover:text-white"
                        aria-label="AceHost on Instagram"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect
                            x="2"
                            y="2"
                            width="20"
                            height="20"
                            rx="5"
                            ry="5"
                          ></rect>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                        </svg>
                      </a>
                      <a
                        href="https://www.youtube.com/@acehost_Whistler/videos"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-950 transition-colors hover:border-stone-900 hover:bg-stone-950 hover:text-white"
                        aria-label="AceHost on YouTube"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  id="contact-form"
                  className="scroll-mt-24 border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7"
                >
              <h2 className="mb-6 text-2xl font-semibold tracking-tight">Send Us a Message</h2>
              
              {/* Form Type Selection */}
              <div className="flex mb-8 border border-gray-300 rounded-md overflow-hidden">
                <button
                  onClick={() => handleFormTypeChange("traveler")}
                  className={`flex-1 py-3 px-4 text-center font-medium ${
                    formType === "traveler"
                      ? "bg-black text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  For Travelers
                </button>
                <button
                  onClick={() => handleFormTypeChange("propertyManagement")}
                  className={`flex-1 py-3 px-4 text-center font-medium ${
                    formType === "propertyManagement"
                      ? "bg-black text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Property Management Services
                </button>
              </div>
              
              {/* Contact Form */}
              <div className="mt-8">
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                  method="post"
                  encType="application/x-www-form-urlencoded"
                >
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                {formType === "traveler" && (
                  <>
                <div>
                  <label
                    htmlFor="dates"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    What dates are you interested in?
                  </label>
                  <input
                    type="text"
                    id="dates"
                    name="dates"
                    value={formData.dates}
                    onChange={handleChange}
                    placeholder="e.g., Dec 20, 2024 - Jan 3, 2025"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="guests"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Number of Guests
                  </label>
                  <input
                    type="text"
                    id="guests"
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    placeholder="e.g., 4 adults, 2 children"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="propertyInterest"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Which property are you interested in?
                  </label>
                  <input
                    type="text"
                    id="propertyInterest"
                    name="propertyInterest"
                    value={formData.propertyInterest}
                    onChange={handleChange}
                    placeholder="e.g., TimberVue, or any 4-bedroom property"
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    What is roughly your nightly budget? *
                  </label>
                  <input
                    type="text"
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    required
                    placeholder="Please specify currency CAD or USD."
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                  />
                  <p className="text-sm text-gray-500 mt-1">Example: Our top properties average 7k-10k CAD nightly. Christmas/NY can range from 7000-23,000 nightly.</p>
                </div>
                  </>
                )}

                {formType === "propertyManagement" && (
                  <div>
                    <label
                      htmlFor="propertyAddress"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      Address of Property to Manage *
                    </label>
                    <input
                      type="text"
                      id="propertyAddress"
                      name="propertyAddress"
                      value={formData.propertyAddress}
                      onChange={handleChange}
                      required
                      placeholder="e.g., 123 Whistler Way, Whistler, BC"
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    Additional Information *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                    placeholder={formType === "propertyManagement" 
                      ? "Please provide details about your property (bedrooms, bathrooms, amenities, etc.)" 
                      : "Please provide any additional details about your stay."
                    }
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-black text-white px-6 py-4 rounded-md text-lg font-medium hover:bg-gray-800 transition-colors flex items-center justify-center disabled:opacity-70"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <span>Send Message</span>
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </>
                  )}
                </button>

                {submitSuccess && (
                  <div className="p-4 bg-green-50 text-green-700 rounded-md">
                    <p className="font-medium">{statusMessage}</p>
                  </div>
                )}

                {submitError && (
                  <div className="p-4 bg-red-50 text-red-700 rounded-md">
                    <p className="font-medium">{statusMessage || "There was an error sending your message."}</p>
                    <p>Please try again later or contact us directly at ben@acehost.ca or +1 604 764 8919.</p>
                  </div>
                )}
              </form>
              </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-stone-950 py-16 text-white sm:py-20">
            <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
              <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to experience the AceHost difference?
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                Whether you&apos;re a property owner looking for management services
                or a traveler seeking a luxury stay in Whistler, we&apos;re here to
                help.
              </p>
              <div className="flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/list-property"
                  className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-stone-100"
                >
                  List Your Property
                </Link>
                <Link
                  href="/properties"
                  className="inline-flex items-center justify-center rounded-lg border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  Browse Properties
                </Link>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default Contact;
