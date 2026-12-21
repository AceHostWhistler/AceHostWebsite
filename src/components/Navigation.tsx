import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  ChevronDown,
  ChevronRight,
  X,
  Globe,
  Instagram,
  Facebook,
  MessageCircle,
} from "lucide-react";
import LanguageSelector from "./LanguageSelector";
import VideoEmbedFrame from "./VideoEmbedFrame";
import { buildYouTubeEmbedUrl } from "@/lib/videoEmbeds";
import { useRouter } from "next/router";
import { getPrimaryNavBlogArticles } from "@/utils/blogArticles";
import {
  PROPERTY_CATEGORY_FILTERS,
  propertyCategoryHref,
} from "@/data/properties/propertyFilters";

interface NavigationProps {
  currentPage?: string;
  showActions?: boolean;
  transparent?: boolean;
}

const Navigation = ({
  currentPage,
  showActions = true,
  transparent = false,
}: NavigationProps) => {
  const { push } = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showRentalsDropdown, setShowRentalsDropdown] = useState(false);
  const [showResourcesDropdown, setShowResourcesDropdown] = useState(false);
  const [showMobileRentalsDropdown, setShowMobileRentalsDropdown] =
    useState(false);
  const [showMobileResourcesDropdown, setShowMobileResourcesDropdown] =
    useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const rentalsRef = useRef<HTMLDivElement>(null);
  const resourcesRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Handle scroll events for sticky header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Handle body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        rentalsRef.current &&
        !rentalsRef.current.contains(event.target as Node)
      ) {
        setShowRentalsDropdown(false);
      }

      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(event.target as Node)
      ) {
        setShowResourcesDropdown(false);
      }

      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target as Node) &&
        !(event.target as HTMLElement).closest(
          'button[aria-label="Toggle menu"]'
        )
      ) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [rentalsRef, resourcesRef, mobileMenuRef]);

  const resourcesDropdownItems = [
    { text: "All Blogs", url: "/blogs" },
    { text: "FAQ's", url: "/faq" },
  ];

  const navLinks = [
    { text: "Home", url: "/" },
    { text: "Luxury Rental Homes", url: "/properties" },
    { text: "Concierge Services", url: "/concierge-service" },
    { text: "Property Management", url: "/list-property" },
    { text: "About us", url: "/our-story" },
  ];

  const rentalFilterLinks = PROPERTY_CATEGORY_FILTERS.map((filter) => ({
    text: filter.label,
    url: propertyCategoryHref(filter.id, { scrollToOptions: true }),
  }));
  const navBlogArticles = getPrimaryNavBlogArticles(4);
  const featuredBlog = navBlogArticles[0];
  const moreBlogs = navBlogArticles.slice(1, 4);

  const closePrimaryDropdowns = () => {
    setShowRentalsDropdown(false);
    setShowResourcesDropdown(false);
  };

  const overlay = Boolean(transparent && !isScrolled);
  const navLinkClass = (active: boolean) =>
    overlay
      ? active
        ? "text-white border-b-2 border-white"
        : "text-white/90 hover:text-white transition-colors duration-300 group"
      : active
        ? "text-black border-b-2 border-black"
        : "text-gray-700 hover:text-black transition-colors duration-300 group";
  const navUnderlineClass = overlay
    ? "absolute bottom-0 left-0 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-300 ease-in-out"
    : "absolute bottom-0 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300 ease-in-out";

  return (
    <nav
      className={`${
        overlay
          ? "bg-transparent shadow-none"
          : isScrolled
            ? "bg-white/90 shadow-lg backdrop-blur-sm"
            : "bg-white shadow-md"
      } ${transparent ? "fixed inset-x-0 top-0" : "sticky top-0"} z-50 transition-all duration-300`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`flex items-center justify-between ${isScrolled ? 'h-16' : 'h-20'} transition-all duration-300`}>
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0" onMouseEnter={closePrimaryDropdowns}>
              <div className={`relative ${isScrolled ? 'w-36 h-14' : 'w-40 h-16'} transition-all duration-300`}>
                <Image
                  src="/logo.png"
                  alt="AceHost Logo"
                  fill
                  sizes="160px"
                  className={`object-contain ${overlay ? "brightness-0 invert" : ""}`}
                  loading="eager"
                />
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center space-x-2">
              {navLinks.map((link, index) =>
                link.url === "/properties" ? (
                  <div key={index} className="relative" ref={rentalsRef}>
                    <div
                      onMouseEnter={() => setShowRentalsDropdown(true)}
                      className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center relative ${navLinkClass(
                        currentPage === link.url
                      )}`}
                    >
                      <Link
                        href={link.url}
                        onClick={closePrimaryDropdowns}
                        className="inline-flex items-center"
                      >
                        {link.text}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setShowRentalsDropdown(!showRentalsDropdown)}
                        className="ml-1"
                        aria-label="Toggle luxury rental homes menu"
                      >
                        <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                      </button>
                      {currentPage !== link.url && (
                        <span className={navUnderlineClass}></span>
                      )}
                    </div>

                    {showRentalsDropdown && (
                      <div className="absolute top-full left-0 mt-2 w-72 bg-white shadow-lg border border-gray-100 rounded-md py-2 z-50">
                        {rentalFilterLinks.map((item) => (
                          <Link
                            key={item.text}
                            href={item.url}
                            scroll={false}
                            onClick={() => setShowRentalsDropdown(false)}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-black"
                          >
                            {item.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={link.url}
                    onMouseEnter={closePrimaryDropdowns}
                    onClick={closePrimaryDropdowns}
                    className={`px-4 py-2 rounded-md text-sm font-semibold relative ${navLinkClass(
                      currentPage === link.url
                    )}`}
                  >
                    {link.text}
                    {currentPage !== link.url && (
                      <span className={navUnderlineClass}></span>
                    )}
                  </Link>
                )
              )}

              {/* Resources Dropdown */}
              <div className="relative" ref={resourcesRef}>
                <button
                  onMouseEnter={() => {
                    setShowRentalsDropdown(false);
                    setShowResourcesDropdown(true);
                  }}
                  onClick={() =>
                    setShowResourcesDropdown(!showResourcesDropdown)
                  }
                  className={`px-4 py-2 rounded-md text-sm font-semibold flex items-center relative ${navLinkClass(
                    currentPage === "/resources"
                  )}`}
                >
                  Resources
                  <ChevronDown className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  {currentPage !== "/resources" && (
                    <span className={navUnderlineClass}></span>
                  )}
                </button>

                {/* Desktop Dropdown */}
                {showResourcesDropdown && (
                  <div
                    className="absolute top-full right-0 w-[960px] bg-white shadow-lg z-50 py-8 px-8 -mr-24 mt-2 hidden lg:block"
                    onMouseLeave={() => setShowResourcesDropdown(false)}
                  >
                    <div className="grid grid-cols-12 gap-6">
                      {/* Left column */}
                      <div className="col-span-3">
                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-gray-200">
                          Featured Blog Article
                        </h3>
                        {featuredBlog ? (
                        <div className="mb-6">
                          <div className="mb-3 rounded-md overflow-hidden">
                            <Link href={featuredBlog.link} onClick={() => setShowResourcesDropdown(false)}>
                              <Image
                                src={featuredBlog.coverImage}
                                alt={featuredBlog.title}
                                width={300}
                                height={150}
                                className="w-full h-36 object-cover"
                              />
                            </Link>
                          </div>
                          <Link href={featuredBlog.link} onClick={() => setShowResourcesDropdown(false)}>
                            <h4 className="text-base font-bold leading-tight hover:text-blue-600 transition-colors duration-300">
                              {featuredBlog.title}
                            </h4>
                          </Link>
                        </div>
                        ) : null}

                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-gray-200">
                          More Resources
                        </h3>
                        <ul className="space-y-2">
                          <li className="flex items-center">
                            <ChevronRight className="h-4 w-4 text-gray-400 mr-1" />
                            <Link
                              href="/blogs"
                              className="text-sm text-gray-600 hover:text-gray-900 hover:underline py-1"
                              onClick={() => setShowResourcesDropdown(false)}
                            >
                              All Blogs
                            </Link>
                          </li>
                          <li className="flex items-center">
                            <ChevronRight className="h-4 w-4 text-gray-400 mr-1" />
                            <Link
                              href="/faq"
                              className="text-sm text-gray-600 hover:text-gray-900 hover:underline py-1"
                              onClick={() => setShowResourcesDropdown(false)}
                            >
                              FAQ's
                            </Link>
                          </li>
                        </ul>
                      </div>

                      {/* Middle column - Blog Posts */}
                      <div className="col-span-6 border-l border-gray-100 pl-6">
                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-gray-200">
                          More Blogs
                        </h3>

                        {/* Blog entries */}
                        <div className="space-y-4 mb-6">
                          {moreBlogs.map((article) => (
                            <Link
                              key={article.link}
                              href={article.link}
                              onClick={() => setShowResourcesDropdown(false)}
                              className="flex gap-4 group hover:bg-gray-50 p-3 rounded-lg transition-all duration-300"
                            >
                              <div className="flex-shrink-0 w-32 overflow-hidden rounded-md">
                                <Image
                                  src={article.coverImage}
                                  alt={article.title}
                                  width={128}
                                  height={96}
                                  className="w-full h-24 object-cover rounded-md transform group-hover:scale-105 transition-transform duration-300"
                                />
                              </div>
                              <div className="flex-grow">
                                <h4 className="font-semibold text-sm mb-1 group-hover:text-blue-600 transition-colors duration-300">
                                  {article.title}
                                </h4>
                                {article.description ? (
                                  <p className="text-xs text-gray-600 leading-tight">
                                    {article.description}
                                  </p>
                                ) : null}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      {/* Right column - YouTube Videos */}
                      <div className="col-span-3 border-l border-gray-100 pl-6">
                        <h3 className="text-sm font-semibold mb-3 pb-2 border-b border-gray-200">
                          YouTube Videos
                        </h3>

                        {/* Video thumbnails vertical layout */}
                        <div className="space-y-3 mb-6">
                          {/* Video 1 */}
                          <Link
                            href="https://www.youtube.com/watch?v=BKK5X_LPd8k"
                            target="_blank"
                            className="block group hover:bg-gray-50 p-2 rounded-lg transition-all duration-300"
                          >
                            <div className="w-full h-20 rounded-md overflow-hidden mb-1 relative">
                              <VideoEmbedFrame
                                src={buildYouTubeEmbedUrl("BKK5X_LPd8k", {
                                  autoplay: true,
                                  mute: true,
                                  loop: true,
                                  controls: false,
                                })}
                                title="The Dream Luxury Whistler Vacation"
                                className="w-full h-full pointer-events-none border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              />
                              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                            </div>
                            <h5 className="text-xs font-medium leading-tight mt-1 group-hover:text-blue-600 transition-colors">
                              The Dream Luxury Whistler Vacation!
                            </h5>
                            <p className="text-[10px] text-gray-500">
                              AceHost Whistler Experience Promo
                            </p>
                          </Link>

                          {/* Video 2 */}
                          <Link
                            href="https://www.youtube.com/watch?v=GOzVT9x08sc"
                            target="_blank"
                            className="block group hover:bg-gray-50 p-2 rounded-lg transition-all duration-300"
                          >
                            <div className="w-full h-20 rounded-md overflow-hidden mb-1 relative">
                              <VideoEmbedFrame
                                src={buildYouTubeEmbedUrl("GOzVT9x08sc", {
                                  autoplay: true,
                                  mute: true,
                                  loop: true,
                                  controls: false,
                                })}
                                title="Luxury Chalet Tour"
                                className="w-full h-full pointer-events-none border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              />
                              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                            </div>
                            <h5 className="text-xs font-medium leading-tight mt-1 group-hover:text-blue-600 transition-colors">
                              Tour a Luxury Ski Chalet in Whistler
                            </h5>
                            <p className="text-[10px] text-gray-500">
                              AceHost Chalet La Forja Showcase
                            </p>
                          </Link>

                          {/* Video 3 */}
                          <Link
                            href="https://www.youtube.com/watch?v=cNHhE2B8Zeo"
                            target="_blank"
                            className="block group hover:bg-gray-50 p-2 rounded-lg transition-all duration-300"
                          >
                            <div className="w-full h-16 rounded-md overflow-hidden mb-1 relative">
                              <VideoEmbedFrame
                                src={buildYouTubeEmbedUrl("cNHhE2B8Zeo", {
                                  autoplay: true,
                                  mute: true,
                                  loop: true,
                                  controls: false,
                                })}
                                title="The Ultimate Luxury Whistler Chalet Winter Road Trip"
                                className="w-full h-full pointer-events-none border-0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              />
                              <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity"></div>
                            </div>
                            <h5 className="text-xs font-medium leading-tight mt-1 group-hover:text-blue-600 transition-colors">
                              The Ultimate Luxury Whistler Chalet Winter Road
                              Trip
                            </h5>
                            <p className="text-[10px] text-gray-500">
                              Whistler, BC, Canada | Chalet La Forja
                            </p>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                onMouseEnter={closePrimaryDropdowns}
                onClick={closePrimaryDropdowns}
                className={`ml-2 px-5 py-2 rounded-md text-sm font-semibold transition-colors whitespace-nowrap ${
                  overlay
                    ? "bg-white text-stone-950 hover:bg-stone-100"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-3 rounded-md transition-colors ${
                overlay
                  ? "text-white hover:bg-white/10"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Fixed position with overlay */}
      {isMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setIsMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileMenuRef}
            className={`fixed left-0 right-0 bottom-0 bg-white shadow-lg z-40 overflow-y-auto max-h-[calc(100vh-5rem)] transform transition-transform duration-300 lg:hidden ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
            style={{
              top: isScrolled ? "64px" : "80px", // Height of the navigation bar (16px or 20px * 4)
            }}
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link, index) =>
                link.url === "/properties" ? (
                  <div key={index} className="rounded-md overflow-hidden">
                    <div
                      className={`flex justify-between items-center w-full py-3 px-4 rounded-md text-base ${
                        currentPage === link.url
                          ? "bg-gray-100 text-black font-semibold"
                          : "text-gray-700 hover:text-black hover:bg-gray-50 transition-all"
                      }`}
                    >
                      <Link
                        href={link.url}
                        onClick={() => setIsMenuOpen(false)}
                        className="flex-1"
                      >
                        <span>{link.text}</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setShowMobileRentalsDropdown(!showMobileRentalsDropdown)
                        }
                        aria-label="Toggle luxury rental homes menu"
                      >
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            showMobileRentalsDropdown ? "transform rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>

                    {showMobileRentalsDropdown && (
                      <div className="mt-1 ml-4 pl-4 border-l-2 border-gray-100 space-y-1">
                        {rentalFilterLinks.map((item) => (
                          <Link
                            key={item.text}
                            href={item.url}
                            scroll={false}
                            onClick={() => {
                              setShowMobileRentalsDropdown(false);
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center py-2.5 px-4 text-base text-gray-600 hover:text-black rounded-md"
                          >
                            <ChevronRight className="h-4 w-4 mr-2" />
                            {item.text}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={link.url}
                    onClick={() => setIsMenuOpen(false)}
                    className={`flex items-center py-3 px-4 rounded-md text-base ${
                      currentPage === link.url
                        ? "bg-gray-100 text-black font-semibold"
                        : "text-gray-700 hover:text-black hover:bg-gray-50 transition-all"
                    }`}
                  >
                    {link.text}
                  </Link>
                )
              )}

              {/* Resources Dropdown Mobile */}
              <div className="rounded-md overflow-hidden">
                <button
                  onClick={() =>
                    setShowMobileResourcesDropdown(!showMobileResourcesDropdown)
                  }
                  className={`flex justify-between items-center w-full py-3 px-4 rounded-md text-base ${
                    currentPage === "/resources"
                      ? "bg-gray-100 text-black font-semibold"
                      : "text-gray-700 hover:text-black hover:bg-gray-50 transition-all"
                  }`}
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`h-5 w-5 transition-transform ${
                      showMobileResourcesDropdown ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                {showMobileResourcesDropdown && (
                  <div className="mt-1 ml-4 pl-4 border-l-2 border-gray-100 space-y-2">
                    <Link
                      href="/blogs"
                      onClick={() => {
                        setShowMobileResourcesDropdown(false);
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center py-3 px-4 text-base text-gray-600 hover:text-black rounded-md"
                    >
                      <ChevronRight className="h-4 w-4 mr-2" />
                      All Blogs
                    </Link>
                    <Link
                      href="/faq"
                      onClick={() => {
                        setShowMobileResourcesDropdown(false);
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center py-3 px-4 text-base text-gray-600 hover:text-black rounded-md"
                    >
                      <ChevronRight className="h-4 w-4 mr-2" />
                      FAQ's
                    </Link>
                    {featuredBlog ? (
                    <Link
                      href={featuredBlog.link}
                      onClick={() => {
                        setShowMobileResourcesDropdown(false);
                        setIsMenuOpen(false);
                      }}
                      className="flex items-center py-3 px-4 text-base text-gray-600 hover:text-black hover:bg-gray-50 rounded-md transition-colors"
                    >
                      <ChevronRight className="h-4 w-4 mr-2" />
                      Featured: {featuredBlog.title.length > 42
                        ? `${featuredBlog.title.slice(0, 39)}…`
                        : featuredBlog.title}
                    </Link>
                    ) : null}
                    {moreBlogs.map((article) => (
                      <Link
                        key={article.link}
                        href={article.link}
                        onClick={() => {
                          setShowMobileResourcesDropdown(false);
                          setIsMenuOpen(false);
                        }}
                        className="flex items-center py-3 px-4 text-base text-gray-600 hover:text-black hover:bg-gray-50 rounded-md transition-colors"
                      >
                        <ChevronRight className="h-4 w-4 mr-2" />
                        {article.title.length > 48
                          ? `${article.title.slice(0, 45)}…`
                          : article.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center justify-center py-4 px-4 mt-4 text-center bg-black text-white rounded-md text-base font-medium whitespace-nowrap"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default Navigation;
