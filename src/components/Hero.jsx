import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);

  const firstHeadingRef = useRef(null);
  const secondHeadingRef = useRef(null);

  const thirdSectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const firstWords =
        firstHeadingRef.current.querySelectorAll(".word");

      const line1 =
        thirdSectionRef.current.querySelectorAll(".line-1 .impact-letter");

      const line2 =
        thirdSectionRef.current.querySelectorAll(".line-2 .impact-letter");

      const line3 =
        thirdSectionRef.current.querySelectorAll(".line-3 .impact-letter");

      // INITIAL STATES
      gsap.set(firstWords, {
        opacity: 0,
        filter: "blur(24px)",
      });

      gsap.set(secondHeadingRef.current, {
        opacity: 0,
        scale: 0.96,
        filter: "blur(24px)",
      });

      gsap.set([line1, line2, line3], {
        opacity: 0,
        y: 140,
        rotateX: -90,
        filter: "blur(14px)",
        transformPerspective: 1200,
      });

      // FIRST HERO ENTRY
      gsap.to(firstWords, {
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.8,
        stagger: 0.06,
        ease: "expo.out",
      });

      // HERO PIN SECTION
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=220%",
          scrub: 1.6,
          pin: true,
          anticipatePin: 1,
        },
      });

      // FIRST TEXT OUT
      tl.to(firstHeadingRef.current, {
        opacity: 0,
        scale: 0.96,
        filter: "blur(16px)",
        ease: "expo.out",
        duration: 1,
      });

      // SECOND TEXT IN
      tl.to(
        secondHeadingRef.current,
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          ease: "expo.out",
          duration: 1,
        },
        "-=0.4"
      );

      // SEQUENCED SECTION
      const sequenceTl = gsap.timeline({
        scrollTrigger: {
          trigger: thirdSectionRef.current,
          start: "top 78%",
          end: "top 8%",
          scrub: 6.4, // smoother + slower
        },
      });

      // FIRST LINE
      sequenceTl.to(line1, {
        opacity: 1,
        y: 0,
        rotateX: 0,
        filter: "blur(0px)",
        stagger: 0.055,
        duration: 2.2,
        ease: "power3.out",
      });

      // SECOND LINE
      sequenceTl.to(
        line2,
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          stagger: 0.055,
          duration: 2.2,
          ease: "power3.out",
        },
        "+=0.3"
      );

      // THIRD LINE
      sequenceTl.to(
        line3,
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: "blur(0px)",
          stagger: 0.055,
          duration: 2.2,
          ease: "power3.out",
        },
        "+=0.3"
      );
    });

    return () => ctx.revert();
  }, []);

  const splitWords = (text) =>
    text.split(" ").map((word, i) => (
      <span
        key={i}
        className="word inline-block mr-[0.25em] will-change-[filter]"
      >
        {word}
      </span>
    ));

  const splitLetters = (text) =>
    text.split("").map((letter, i) => (
      <span
        key={i}
        className="impact-letter inline-block will-change-transform"
      >
        {letter === " " ? "\u00A0" : letter}
      </span>
    ));

  return (
    <>
      {/* WRAPPER FOR CONTINUOUS BACKGROUND */}
      <div className="relative bg-[#0b0b0c] overflow-hidden">

        {/* GLOBAL CONTINUOUS BACKGROUND */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Premium Gradient */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(120,119,198,0.18),transparent_30%),radial-gradient(circle_at_top_right,rgba(255,119,198,0.10),transparent_30%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.03),transparent_40%)]" />

          {/* Grid */}
          <div className="absolute inset-0 flex justify-between opacity-[0.05]">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="w-px h-full bg-white" />
            ))}
          </div>

          {/* Noise */}
          <div className="absolute inset-0 opacity-[0.035] mix-blend-soft-light bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]" />

          {/* Global Glow */}
          <div className="absolute top-[-120px] left-[-100px] h-[420px] w-[420px] rounded-full bg-violet-500/20 blur-[140px]" />

          <div className="absolute bottom-[-150px] right-[-120px] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[160px]" />

          <div className="absolute top-[30%] left-[40%] h-[300px] w-[300px] rounded-full bg-cyan-400/10 blur-[140px]" />

          <div className="absolute top-[120%] left-[15%] h-[450px] w-[450px] rounded-full bg-violet-500/10 blur-[170px]" />

          <div className="absolute top-[160%] right-[10%] h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[170px]" />

          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_45%,rgba(0,0,0,0.65)_100%)]" />
        </div>

        {/* HERO SECTION */}
        <section
          ref={sectionRef}
          className="relative min-h-screen flex items-center justify-center px-6"
        >
          {/* Content */}
          <div className="relative z-10 w-full max-w-[1200px] min-h-[520px] flex items-center justify-center text-center">

            {/* FIRST HERO */}
            <h1
              ref={firstHeadingRef}
              className="
                absolute
                inset-0
                w-full
                flex
                flex-col
                items-center
                justify-center
                text-white
                font-[700]
                leading-[1.05]
                tracking-[-0.05em]
                font-bigShoulders
                text-[2.8rem]
                md:text-[4.5rem]
                lg:text-[6rem]
              "
            >
              <div className="overflow-hidden pb-3">
                {splitWords("Hello, I'm Safeer")}
              </div>

              <div className="overflow-hidden pb-3">
                {splitWords("a Full Stack Developer")}
              </div>
            </h1>

            {/* SECOND HERO */}
            <h1
              ref={secondHeadingRef}
              className="
                absolute
                inset-0
                w-full
                flex
                flex-col
                items-center
                justify-center
                text-white
                font-[700]
                leading-[1.05]
                tracking-[-0.05em]
                font-bigShoulders
                text-[2.8rem]
                md:text-[4.5rem]
                lg:text-[6rem]
              "
            >
              <div className="overflow-hidden pb-3">
                <span className="block">
                  I create living, breathing
                </span>
              </div>

              <div className="overflow-hidden pb-3">
                <span className="block">
                  websites for brands that want
                </span>
              </div>

              <div className="overflow-hidden pb-3">
                <span className="block">
                  to be felt, not just seen.
                </span>
              </div>
            </h1>
          </div>
        </section>

        {/* SEQUENCED SECTION */}
        <section
          ref={thirdSectionRef}
          className="relative min-h-screen flex items-center justify-center px-6"
        >
          {/* TEXT */}
          <div className="relative z-10 text-center">
            <h2
              className="
                text-white
                font-bigShoulders
                font-[800]
                leading-[0.9]
                tracking-[-0.06em]
                text-[5rem]
                md:text-[8rem]
                lg:text-[12rem]
              "
            >
              <div className="overflow-hidden line-1">
                {splitLetters("BUILDING")}
              </div>

              <div className="overflow-hidden line-2">
                {splitLetters("SYSTEM")}
              </div>

              <div className="overflow-hidden line-3">
                {splitLetters("WITH IMPACT")}
              </div>
            </h2>
          </div>
        </section>
      </div>
    </>
  );
}