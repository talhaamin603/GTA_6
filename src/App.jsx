import React, { useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import "remixicon/fonts/remixicon.css";

function App() {
  const [showContent, setShowContent] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

  useGSAP(() => {
    if (!showContent) return;

    gsap.to(".main", { scale: 1, rotate: 0, duration: 2, delay: "-1", ease: "Expo.easeInOut" });
    gsap.to(".sky", { scale: 1.05, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });
    gsap.to(".bg", { scale: 1.05, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });
    gsap.to(".character", {
  scale: 0.4,
  x: "-50%",
  bottom: "-60%",
  rotate: 0,
  duration: 2,
  delay: "-.8",
  ease: "Expo.easeInOut",
});


    gsap.to(".text", { scale: 1, rotate: 0, duration: 2, delay: "-.8", ease: "Expo.easeInOut" });

    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      gsap.to(".main .text", { x: `${xMove * 0.4}%` });
      gsap.to(".sky", { x: xMove });
      gsap.to(".bg", { x: xMove * 1.7 });
    });
  }, [showContent]);

  return (
    <>
    
      {/* Loader */}
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen bg-black">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {/* Main */}
      {showContent && (
        <div className="main w-full rotate-[-8deg] scale-[1.3] md:scale-[1.5]">
          <div className="landing relative w-full h-screen bg-black overflow-hidden">
            {/* Navbar */}
            <div className="navbar absolute top-0 left-0 z-10 w-full py-6 px-8 md:py-10 md:px-14">
              <div className="logo flex gap-5 md:gap-7">
                <div className="lines flex flex-col gap-[4px] md:gap-[6px]">
                  <div className="line w-12 h-1.5 md:w-16 md:h-2 bg-white"></div>
                  <div className="line w-8 h-1.5 md:w-10 md:h-2 bg-white"></div>
                  <div className="line w-5 h-1.5 md:w-6 md:h-2 bg-white"></div>
                </div>
                <h3 className="text-2xl md:text-4xl -mt-[6px] md:-mt-[8px] leading-none text-white">
                  Rockstar
                </h3>
              </div>
            </div>

            {/* Backgrounds */}
            <div className="imagesdiv relative w-full h-full overflow-hidden">
              <img
                className="absolute sky scale-[1.3] md:scale-[1.5] rotate-[-15deg] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
                alt=""
              />
              <img
                className="absolute bg scale-[1.5] md:scale-[1.7] rotate-[-3deg] top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
              {/* GTA Text */}
              <div className="text text-white flex flex-col gap-3 absolute top-16 md:top-20 left-1/2 -translate-x-1/2 scale-100 md:scale-100 rotate-[-8deg]">
  <h1 className="text-4xl md:text-6xl lg:text-8xl leading-none -ml-10 md:-ml-20">
    grand
  </h1>
  <h1 className="text-4xl md:text-6xl lg:text-8xl leading-none ml-5 md:ml-10">
    theft
  </h1>
  <h1 className="text-4xl md:text-6xl lg:text-8xl leading-none -ml-10 md:-ml-20">
    auto
  </h1>
</div>

              {/* Character */}
 <img
  className="absolute character -bottom-[20%] md:-bottom-[25%] left-1/2 -translate-x-1/2 scale-100 rotate-[-15deg]"
  src="./girlbg.png"
  alt=""
/>


            </div>

            {/* Bottom Bar */}
            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-10 px-8 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-3 md:gap-4 items-center">
                <i className="text-2xl md:text-4xl ri-arrow-down-line"></i>
                <h3 className="text-lg md:text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute h-[40px] md:h-[55px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./ps5.png"
                alt=""
              />
            </div>
          </div>

          {/* Section 2 */}
          <div className="w-full h-screen flex flex-col md:flex-row items-center justify-center bg-black px-6 md:px-16">
            <div className="limg relative w-full md:w-1/2 h-64 md:h-full mb-6 md:mb-0">
              <img
                className="absolute scale-[1.1] md:scale-[1.3] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                src="./imag.png"
                alt=""
              />
            </div>

            <div className="rg w-full md:w-[40%] py-6 md:py-12 text-white">
<h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] hover:text-yellow-400 transition duration-300 ease-in-out">
  Still Running,
</h1>
<h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)] hover:text-yellow-400 transition duration-300 ease-in-out">
  Not Hunting
</h1>


  <p className="mt-4 md:mt-6 text-sm md:text-base font-[Helvetica_Now_Display]">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio possimus asperiores nam.
  </p>
  <p className="mt-2 text-sm md:text-base font-[Helvetica_Now_Display]">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. At eius illum fugit eligendi nesciunt quia similique velit.
  </p>
  <p className="mt-4 md:mt-6 text-sm md:text-base font-[Helvetica_Now_Display]">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. At eius illum fugit eligendi nesciunt quia similique velit excepturi soluta.
  </p>

<button className="relative bg-yellow-500 px-6 md:px-8 py-3 md:py-4 text-black mt-6 md:mt-8 text-lg md:text-xl lg:text-2xl font-bold rounded-xl shadow-lg 
  hover:bg-yellow-400 hover:shadow-yellow-500/80 
  transition-all duration-300 ease-in-out 
  hover:scale-110 active:scale-95
  before:content-[''] before:absolute before:inset-0 before:rounded-xl before:blur-lg before:bg-yellow-400/50 before:opacity-0 hover:before:opacity-100">
  Download Now
</button>

</div>



          </div>
        </div>
      )}
    </>
  );
}

export default App;
