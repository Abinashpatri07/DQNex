import React from "react";

const WhoWeAre = () => {
  return (
    <section className="w-full bg-transparent px-7 py-14 sm:px-8 md:px-10 lg:px-12 lg:py-16 xl:px-14">
      <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
        {/* =====================================================
            LEFT : IMAGE (right column ki height ke barabar)
        ====================================================== */}
        <div className="relative h-[320px] w-full overflow-hidden rounded-[14px] bg-[#0d223b] sm:h-[380px] lg:h-auto lg:min-h-[280px]">
          <img
            src="/assets/aboutoverview.png"
            alt="DQNeX team"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>

        {/* =====================================================
            RIGHT : CONTENT (height content se decide hoti hai)
        ====================================================== */}
        <div className="flex w-full flex-col">
          {/* HEADING */}
          <h2 className="shrink-0 text-[26px] font-medium leading-none tracking-[-1.5px] text-white md:text-[32px] lg:text-[36px]">
            Who{" "}
            <span className="bg-gradient-to-r from-blue-500 via-purple-400 to-orange-400 bg-clip-text text-transparent">
              We Are
            </span>
          </h2>

          {/* PARAGRAPH */}
          <div className="mt-6">
            <p className="text-[17px] font-normal leading-[1.45] text-white/90">
              DQNeX is a global IT consulting and services company delivering
              reliable, secure, and scalable technology solutions across IT
              consulting, application and infrastructure management, managed
              services, and business process support—partnering with enterprises
              as a trusted advisor to modernize systems, optimize operations, and
              drive sustainable growth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;