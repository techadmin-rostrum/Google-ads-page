import * as React from "react";
import { ChevronUp } from "lucide-react";
import { ASSET_PREFIX } from "@/constants/landing";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white pt-8 pb-16 font-sans text-[#09859C] md:py-16">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-[#ffc805]" />

      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:px-12">
        {/* Column 1: Logo & About */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#09859C] p-4 rounded-xl w-fit">
            <div
              role="img"
              aria-label="Rostrum Education"
              className="h-12 w-[144px] bg-white"
              style={{
                WebkitMaskImage: `url("${ASSET_PREFIX}/RostrumLogo.png")`,
                maskImage: `url("${ASSET_PREFIX}/RostrumLogo.png")`,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "left center",
                maskPosition: "left center",
                WebkitMaskSize: "contain",
                maskSize: "contain",
                maskMode: "alpha",
              }}
            />
          </div>
          <p className="text-[14px] leading-relaxed opacity-95 mt-2">
            Rostrum provides unparalleled services towards supporting students academically through the course along with assistance for admissions into students’ dream universities.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-6 tracking-wide">Quick Links</h3>
          <ul className="flex flex-col gap-4 text-[14px] font-medium">
            <li><a href="https://rostrumedu.com/boarding-schools2/" className="hover:underline">Boarding Schools</a></li>
            <li><a href="https://rostrumedu.com/ivy-league-schools-colleges-admission-consultant-india-dubai/" className="hover:underline">Best IVY League Schools & Colleges Admissions</a></li>
            <li><a href="https://rostrumedu.com/oxbridge-university-interview-prep/" className="hover:underline">Oxbridge University Interview Preparation</a></li>
            <li><a href="https://rostrumedu.com/scholastic-assessment-test/" className="hover:underline">SAT Tutoring</a></li>
            <li><a href="https://rostrumedu.com/business-school-prep/" className="hover:underline">Business Schools</a></li>
            <li><a href="https://rostrumedu.com/psychometric-test/" className="hover:underline">Psychometric Test</a></li>
            <li><a href="https://rostrumedu.com/fashion-and-design-schools/" className="hover:underline">Fashion School</a></li>
            <li><a href="https://rostrumedu.com/latest-articles/" className="hover:underline">Blogs</a></li>
          </ul>
        </div>

        {/* Column 3: Address */}
        <div>
          <h3 className="text-xl font-bold mb-6 tracking-wide">Address</h3>

          <div className="mb-4">
            <h5 className="font-bold text-[15px] mb-1 tracking-wide">London</h5>
            <p className="text-[13.5px] leading-tight opacity-95">71-75 Shelton St, London<br/>WC2H 9JQ, United Kingdom</p>
          </div>

          <div className="mb-4">
            <h5 className="font-bold text-[15px] mb-1 tracking-wide">Dubai</h5>
            <p className="text-[13.5px] leading-tight opacity-95">902,Citadel Tower,<br/>Business Bay, Dubai</p>
          </div>

          <div className="mb-4">
            <h5 className="font-bold text-[15px] mb-1 tracking-wide">Delhi</h5>
            <p className="text-[13.5px] leading-tight opacity-95">13th Floor, Avanta Business Center,<br/>Amba Deep Building, 12, 14,<br/>KG Marg, New Delhi, Delhi 110001</p>
          </div>

          <div>
            <h5 className="font-bold text-[15px] mb-1 tracking-wide">Hong Kong</h5>
            <p className="text-[13.5px] leading-tight opacity-95">Office is 7/F, Causeway tower,<br/>Causeway bay, Hong Kong</p>
          </div>
        </div>

        {/* Column 4: Contact Us */}
        <div>
          <h3 className="text-xl font-bold mb-6 tracking-wide">Contact Us</h3>

          <div className="mb-6 text-[13.5px] leading-relaxed">
            <p className="font-bold mb-1">Phone</p>
            <p><span className="mr-2">UK:</span><a href="tel:+442039784582" className="hover:underline">+44 20 3978 4582</a></p>
            <p><span className="mr-2">UAE:</span><a href="tel:+971509750320" className="hover:underline">+971 50 975 0320</a> / <a href="tel:+97143265957" className="hover:underline">+971 43 265 957</a></p>
            <p><span className="mr-2">India:</span><a href="tel:+919211713376" className="hover:underline">+91 92117 13376</a> / <a href="tel:+917289915813" className="hover:underline">+91 72899 15813</a></p>
            <p><span className="mr-2">Hong Kong:</span><a href="tel:+85261469854" className="hover:underline">+852 6146 9854</a></p>
          </div>

          <div className="mb-6 text-[13.5px]">
            <p className="font-bold mb-1">Email Address</p>
            <p><a href="mailto:info@rostrumedu.com" className="hover:underline">info@rostrumedu.com</a></p>
          </div>

          <div className="flex gap-2 mb-8">
            <a href="https://www.facebook.com/rostrumedu/" target="_blank" rel="noreferrer" className="bg-[#09859C] text-white p-1 rounded-sm hover:opacity-90 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
            </a>
            <a href="https://www.instagram.com/rostrumedu/" target="_blank" rel="noreferrer" className="bg-[#09859C] text-white p-1 rounded-sm hover:opacity-90 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
            </a>
            <a href="https://www.linkedin.com/company/rostrum-edu/" target="_blank" rel="noreferrer" className="bg-[#09859C] text-white p-1 rounded-sm hover:opacity-90 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
            </a>
            <a href="https://twitter.com/rostrumedu" target="_blank" rel="noreferrer" className="bg-[#09859C] text-white p-1 rounded-sm hover:opacity-90 transition-opacity">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
            </a>
          </div>

          <div className="text-[13.5px] flex flex-col gap-1.5 font-medium">
            <a href="https://rostrumedu.com/privacy-policy/" className="hover:underline">Privacy Policy</a>
            <a href="https://rostrumedu.com/terms-and-conditions/" className="hover:underline">Terms and Conditions</a>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className="absolute bottom-8 right-8 w-11 h-11 bg-[#066c7f] hover:bg-[#055766] flex items-center justify-center rounded-full transition-colors shadow-lg"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} className="text-white" />
      </button>
    </footer>
  );
}
