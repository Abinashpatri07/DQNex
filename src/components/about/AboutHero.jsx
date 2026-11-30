import React from "react";

import aboutUsHero from "../../assets/AboutUsHero.png"; // path/extension adjust kar lena

const AboutHero = () => {
  return (
    <section className="relative flex w-full min-h-[360px] flex-col items-center justify-center overflow-hidden bg-transparent px-6 pb-20 pt-[110px] text-center font-sans md:min-h-[420px]">
      {/* Background image */}
      <img
        src={aboutUsHero}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center [mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_78%,transparent_100%)]"
      />

      {/* Dark overlay for text readability */}
      <div
        className="absolute inset-0 opacity-60"
        style={{ backgroundColor: "var(--dq-bg-start, #061423)" }}
      />

      {/* Center radial focus behind the text */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_45%,rgba(5,13,28,0.65)_0%,rgba(5,13,28,0.25)_55%,transparent_100%)]" />

      <div className="relative z-10 w-full max-w-[900px]">
        <h1 className="text-[28px] font-semibold leading-[1.2] tracking-tight text-white md:text-[34px] lg:text-[44px]">
          Innovation Is Our Mindset.
          <br />
          <span className="bg-gradient-to-r from-blue-500 via-purple-400 to-orange-400 bg-clip-text text-transparent">
            Impact Is Our Mission.
          </span>
        </h1>
      </div>
    </section>
  );
};

export default AboutHero;