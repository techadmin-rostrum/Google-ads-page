import * as React from "react";
import { Container } from "@/components/ui/container";
import { ChevronDown, Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { ASSET_PREFIX } from "@/constants/landing";

type DropdownItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
  icon?: React.ReactNode;
  dropdownItems?: DropdownItem[];
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Admissions",
    href: "#",
    hasDropdown: true,
    dropdownItems: [
      { label: "Boarding Schools", href: "https://rostrumedu.com/best-boarding-schools-in-the-world-uk-and-usa/" },
      { label: "Business Schools Prep", href: "https://rostrumedu.com/best-business-schools-in-the-world/" },
      { label: "Fashion and Design Schools", href: "https://rostrumedu.com/best-fashion-designing-schools-collges-in-the-world/" },
      { label: "Ivy league prep", href: "https://rostrumedu.com/ivy-league-schools-colleges-admission-consultant-india-dubai/" },
      { label: "Law School Admissions", href: "https://rostrumedu.com/law-school-admissions/" },
      { label: "Med School", href: "https://rostrumedu.com/med-school-admissions-consulting/" },
      { label: "Oxford and Cambridge Prep", href: "https://rostrumedu.com/oxbridge-university-interview-prep/" },
      { label: "Psychometric Test", href: "https://rostrumedu.com/psychometric-assesment-test-online/" },
      { label: "Summer School", href: "https://rostrumedu.com/summer-school/" },
      { label: "Profile Building", href: "https://rostrumedu.com/profile-building/" },
      { label: "Athletic Recruitment", href: "https://rostrumedu.com/path-to-us-college-opportunities-for-student-athletes/" },
      { label: "Job/Internship Support", href: "https://rostrumedu.com/job-internship-support-at-rostrum/" },
    ],
  },
  {
    label: "Tutoring",
    href: "#",
    hasDropdown: true,
    dropdownItems: [
      { label: "A- Level", href: "https://rostrumedu.com/cambridge-a-level-program-preparation-in-india-dubai/" },
      { label: "AP", href: "https://rostrumedu.com/best-tutors-for-advanced-placement-exams-in-india-dubai/" },
      { label: "IB", href: "https://rostrumedu.com/ib-diploma-program-international-baccalaureate-program-tuition/" },
      { label: "IGCSE", href: "https://rostrumedu.com/igcse-online-tutor-igcse-subjects/" },
    ],
  },
  {
    label: "Test Prep",
    href: "#",
    hasDropdown: true,
    dropdownItems: [
      { label: "ACT", href: "https://rostrumedu.com/act-exam-classes-preparation-in-india-dubai/" },
      { label: "GMAT", href: "https://rostrumedu.com/gmat-coaching-online-exam-preparation-tutors-india-uae/" },
      { label: "GRE", href: "https://rostrumedu.com/gre-online-coaching-gre-exam-preparation-tutors-in-india-uae/" },
      { label: "LNAT", href: "https://rostrumedu.com/lnat-exam-preparation-online-tutors-practice-test-coaching-india-uae/" },
      { label: "SAT", href: "https://rostrumedu.com/scholastic-assessment-test/" },
      { label: "UCAT PREP", href: "https://rostrumedu.com/ucat-exam-practice-test-preparation/" },
      { label: "LSAT PREP", href: "https://rostrumedu.com/law-school-admission-test-preparation-lsat-online-coaching-best-lsat-entrance-exam-preparation-online-in-india-uae/" },
    ],
  },
  {
    label: "Who We Are",
    href: "#",
    hasDropdown: true,
    dropdownItems: [
      { label: "About Us", href: "https://rostrumedu.com/about-rostrum-education/" },
      { label: "Our Team", href: "https://rostrumedu.com/our-team/" },
      { label: "Reviews", href: "https://rostrumedu.com/reviews/" },
      { label: "Featured In", href: "https://rostrumedu.com/featured-in/" },
      { label: "Careers", href: "https://rostrumedu.keka.com/careers" },
    ],
  },
  {
    label: "Resources",
    href: "#",
    hasDropdown: true,
    dropdownItems: [
      { label: "Blogs", href: "https://rostrumedu.com/latest-articles/" },
      { label: "Events & Webinars", href: "https://rostrumedu.com/webinar/" },
      { label: "E-books", href: "https://rostrumedu.com/e-books" },
    ],
  },
  {
    label: "Regions",
    href: "#",
    hasDropdown: true,
    icon: <Globe className="w-4 h-4 mr-1 inline-block" />,
    dropdownItems: [
      { label: "UAE", href: "https://rostrumedu.com/regions/united-arab-emirates/" },
      { label: "US", href: "https://rostrumedu.com/regions/united-states/" },
      { label: "UK", href: "https://rostrumedu.com/regions/united-kingdom/" },
      { label: "Hong Kong", href: "https://rostrumedu.com/regions/hong-kong-hk" },
      { label: "India", href: "https://rostrumedu.com/regions/india/" },
    ],
  },
];

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const navRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleDropdown = (label: string) => {
    if (openDropdown === label) {
      setOpenDropdown(null);
    } else {
      setOpenDropdown(label);
    }
  };

  return (
    <header
      ref={navRef}
      className={cn(
        "fixed top-0 left-0 z-50 w-full transition-all duration-300 bg-white border-b border-gray-100",
        scrolled ? "shadow-md" : ""
      )}
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            scrolled ? "h-[68px] xl:h-[85px]" : "h-[90px] xl:h-[113px]"
          )}
        >
          {/* Logo */}
          <a href="https://rostrumedu.com/" className="flex items-center flex-shrink-0">
            <img
              src={`${ASSET_PREFIX}/RostrumLogo.png`}
              alt="Rostrumedu"
              width="219"
              height="73"
              className={cn(
                "w-auto object-contain transition-all duration-300",
                scrolled ? "h-[38px] md:h-[55px]" : "h-[50px] md:h-[73px]"
              )}
            />
          </a>

          {/* Navigation */}
          <nav className="hidden xl:flex items-center h-full">
            <ul className="flex items-center h-full gap-1 xl:gap-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="relative h-full flex items-center">
                  <button
                    onClick={(e) => {
                      if (item.hasDropdown) {
                        e.preventDefault();
                        toggleDropdown(item.label);
                      }
                    }}
                    className={cn(
                      "group flex items-center text-[12px] xl:text-[13.5px] font-medium uppercase tracking-widest transition-colors h-full px-3 xl:px-4 relative",
                      openDropdown === item.label ? "text-[#09859C]" : "text-[#333] hover:text-[#09859C]"
                    )}
                  >
                    {/* Text wrapper hugs the label so the underline sits just
                        below the text (not at the header's bottom border). */}
                    <span className="relative flex items-center">
                      {item.icon}
                      {item.label}
                      {item.hasDropdown && (
                        <ChevronDown className="w-4 h-4 ml-1 opacity-80" />
                      )}

                      {/* Animated underline sliding in from the left (matches the
                          theme's "ferdinand" menu hover effect). Stays visible when
                          the item's dropdown is open. */}
                      <span
                        className={cn(
                          "pointer-events-none absolute -bottom-1.5 left-0 h-[3px] w-full bg-[#09859C] origin-left transition-transform duration-300 ease-out",
                          openDropdown === item.label
                            ? "scale-x-100"
                            : "scale-x-0 group-hover:scale-x-100"
                        )}
                      />
                    </span>
                  </button>

                  {/* Dropdown Menu */}
                  {item.hasDropdown && item.dropdownItems && (
                    <div
                      className={cn(
                        "absolute top-full left-0 w-[280px] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-200 transform z-50",
                        openDropdown === item.label ? "opacity-100 visible translate-y-0" : "opacity-0 invisible translate-y-2"
                      )}
                    >
                      <ul className="py-4">
                        {item.dropdownItems.map((dropdownItem, idx) => (
                          <li key={idx}>
                            <a
                              href={dropdownItem.href}
                              className="block px-6 py-2.5 text-[11.5px] font-bold uppercase tracking-wider text-[#444] hover:text-[#09859C] transition-colors"
                              onClick={() => setOpenDropdown(null)}
                            >
                              {dropdownItem.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}

              {/* Contact Us Button */}
              <li className="flex items-center ml-2">
                <a
                  href="https://rostrumedu.com/contact-us/"
                  className="bg-[#EED202] text-[#111] text-[13px] xl:text-[14px] font-bold px-5 py-2.5 rounded-[4px] hover:bg-[#d4ba02] transition-colors tracking-wide uppercase shadow-[0_4px_14px_rgba(0,0,0,0.1)]"
                >
                  CONTACT US
                </a>
              </li>
            </ul>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="xl:hidden p-2 text-[#09859C]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="space-y-1.5">
              <span className={cn("block w-6 h-[2px] bg-current transition-transform", isMobileMenuOpen ? "rotate-45 translate-y-[8px]" : "")}></span>
              <span className={cn("block w-6 h-[2px] bg-current transition-opacity", isMobileMenuOpen ? "opacity-0" : "")}></span>
              <span className={cn("block w-6 h-[2px] bg-current transition-transform", isMobileMenuOpen ? "-rotate-45 -translate-y-[8px]" : "")}></span>
            </div>
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 w-full bg-white shadow-lg border-t border-gray-100 z-50 h-[calc(100vh-90px)] overflow-y-auto">
          <ul className="flex flex-col py-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="w-full">
                <button
                  onClick={(e) => {
                    if (item.hasDropdown) {
                      e.preventDefault();
                      toggleDropdown(item.label);
                    }
                  }}
                  className="w-full relative flex items-center justify-center px-6 py-4 text-[14px] font-bold uppercase tracking-widest transition-colors"
                >
                  <span className={cn(
                    "relative flex items-center pb-1",
                    openDropdown === item.label ? "text-[#09859C]" : "text-[#111]"
                  )}>
                    {item.icon}
                    {item.label}
                    {/* Bottom active line */}
                    {openDropdown === item.label && (
                       <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#09859C]" />
                    )}
                  </span>

                  {item.hasDropdown && (
                    <div className="absolute right-6 top-1/2 -translate-y-1/2">
                      <ChevronDown className={cn("w-5 h-5 transition-transform", openDropdown === item.label ? "rotate-180 text-[#09859C]" : "text-[#111]")} strokeWidth={2.5} />
                    </div>
                  )}
                </button>

                {/* Mobile Dropdown */}
                {item.hasDropdown && item.dropdownItems && openDropdown === item.label && (
                  <div className="bg-white px-6 py-2 mb-2">
                    <ul className="flex flex-col items-center">
                      {item.dropdownItems.map((dropdownItem, idx) => (
                        <li key={idx} className="w-full text-center">
                          <a
                            href={dropdownItem.href}
                            className="block py-2.5 text-[12px] md:text-[13px] font-bold tracking-[0.1em] uppercase text-[#333] hover:text-[#09859C]"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {dropdownItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            ))}
            <li className="px-6 pt-4 pb-12 flex justify-center mt-2">
              <a
                href="https://rostrumedu.com/contact-us/"
                className="bg-[#EED202] text-[#111] text-[14px] font-bold px-8 py-3.5 rounded-[6px] hover:bg-[#d4ba02] transition-colors tracking-widest uppercase shadow-[0_4px_14px_rgba(0,0,0,0.15)]"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                CONTACT US
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
