import React from "react";
import { Link } from "react-router-dom";
// 👉 Image ka naam/extension apne file ke hisaab se check kar lena (maine .png maana hai)
import engCTABg from "../../../assets/serviceEngineering-Readyto build.png";

const EngCTA = () => {
  return (
    <section className="w-full py-10 md:py-16 lg:py-24 px-7 sm:px-8 md:px-10 lg:px-12 xl:px-14 font-sans">
      <div className="mx-auto max-w-[1500px] rounded-[32px] overflow-hidden relative bg-[#081525]">

        {/* Background image — poora box cover, right side clear + glow dikhegi */}
        <div className="absolute inset-0 z-0">
          <img
            src={engCTABg}
            alt="Build Digital Solution"
            className="w-full h-full object-cover object-right"
          />
          {/* Mobile: flat dark overlay (text saaf padhe) */}
          <div className="absolute inset-0 bg-[#061423]/70 lg:hidden" />
          {/* Desktop: sirf left side se fade, right side image clear */}
          <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,#061423_0%,rgba(6,20,35,0.92)_28%,rgba(6,20,35,0.4)_45%,transparent_60%)]" />
        </div>

        <div className="relative z-10 flex flex-col lg:flex-row items-center p-10 lg:p-16 gap-12 min-h-[400px]">
          {/* Left Text Area */}
          <div className="w-full lg:w-1/2">
            <p className="text-[#8aa0bc] text-sm font-medium mb-3">Ready to build?</p>
            <h2 className="mb-6 text-[26px] font-semibold leading-tight text-white md:text-[30px] lg:text-[36px]">
              Let's Build Your{" "}
              <span className="text-white">Next</span>
              <br className="hidden md:block" />
              {" "}
              <span className="bg-gradient-to-r from-blue-500 via-purple-400 to-orange-400 bg-clip-text text-transparent">
                Digital Solution
              </span>
            </h2>
            <p className="text-[17px] font-normal leading-[1.45] text-white/90 mb-10 max-w-[540px]">
              From concept to launch, our engineering team is ready to help you design, build and scale digital products for your business.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact#contact-form"
                className="px-8 py-3.5 rounded-full bg-[#3182e0] text-white font-medium hover:bg-[#2877d8] transition-colors flex items-center justify-center gap-2"
              >
                Get in touch
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
              </Link>
              <Link
                to="/contact#contact-form"
                className="px-8 py-3.5 rounded-full border border-white/20 bg-[#050d1c]/50 text-white font-medium hover:bg-white/5 transition-colors flex items-center justify-center"
              >
                Schedule a Consultation
              </Link>
            </div>
          </div>

          {/* Right area is left empty because the background image fills it */}
          <div className="w-full lg:w-1/2 hidden lg:block"></div>
        </div>
      </div>
    </section>
  );
};

export default EngCTA;