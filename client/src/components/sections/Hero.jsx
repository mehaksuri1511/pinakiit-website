
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import CourseQuizBanner from "./CourseQuizBanner";
import SectionWatermark from "../common/SectionWatermark";

const Hero = () => {
  const navigate = useNavigate();

  const handleExplorePrograms = () => {
    navigate("/courses");
  };

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-b
        from-emerald-50
        via-white
        to-white
        text-slate-900
        dark:from-slate-950
        dark:via-slate-900
        dark:to-slate-950
        dark:text-white
      "
    >
      <SectionWatermark
        icons={[
          "Sparkles",
          "Cpu",
          "Code2",
          "Rocket",
          "Lightbulb",
          "GraduationCap",
          "Code2",
          "Cpu",
          "Sparkles",
        ]}
        intensity="strong"
      />

      {/* Background Blur */}
      <div
        className="
          pointer-events-none
          absolute
          left-[-120px]
          top-[-120px]
          h-96
          w-96
          rounded-full
          bg-emerald-200/40
          blur-[120px]
          dark:bg-emerald-900/20
        "
      />

      <div
        className="
          pointer-events-none
          absolute
          right-[-150px]
          bottom-[-100px]
          h-[420px]
          w-[420px]
          rounded-full
          bg-green-200/30
          blur-[150px]
          dark:bg-green-900/15
        "
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div
          className="
            grid
            min-h-screen
            items-center
            gap-16
            pb-24
            pt-20
            lg:grid-cols-2
            lg:gap-12
          "
        >
          {/* Left Side */}
          <div>
            {/* Badge */}
            <div
              className="
                inline-flex
                items-center
                rounded-full
                border
                border-emerald-200
                bg-white
                px-5
                py-2
                shadow-md
                dark:border-emerald-800
                dark:bg-slate-800/80
              "
            >
              <span
                className="
                  text-base
                  font-semibold
                  uppercase
                  tracking-[0.28em]
                  text-emerald-700
                  dark:text-emerald-400
                "
              >
                LEARN • BUILD • GROW
              </span>
            </div>

            {/* Heading */}
            <h1
              className="
                mt-8
                text-5xl
                font-black
                leading-[0.95]
                tracking-tight
                text-slate-900
                dark:text-white
                md:text-7xl
              "
            >
              Build
              <br />
              Future-Ready
              <br />
              <span
                className="
                  bg-gradient-to-r
                  from-green-600
                  via-emerald-500
                  to-green-400
                  bg-clip-text
                  text-transparent
                "
              >
                Professional IT Careers.
              </span>
            </h1>

            {/* Description */}
            <p
              className="
                mt-8
                max-w-xl
                text-xl
                leading-10
                text-slate-600
                dark:text-slate-300
              "
            >
              Learn from industry experts, work on live projects,
              gain practical skills and accelerate your career
              through professional training, internships,
              software development and placement assistance.
            </p>

            {/* Button */}
            <div className="mt-10">
              <button
                type="button"
                onClick={handleExplorePrograms}
                className="
                  inline-flex
                  items-center
                  rounded-full
                  bg-gradient-to-r
                  from-emerald-600
                  to-green-500
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  shadow-xl
                "
              >
                <span className="flex items-center gap-2">
                  Explore Programs
                  <ArrowRight size={18} />
                </span>
              </button>
            </div>
          </div>

          {/* Right Side */}
          <div
            className="
              relative
              flex
              min-h-[520px]
              items-center
              justify-center
              lg:min-h-[600px]
              lg:justify-end
            "
          >
            <div
              className="
                pointer-events-none
                absolute
                h-[520px]
                w-[520px]
                rounded-full
                bg-emerald-300/20
                blur-[120px]
                dark:bg-emerald-500/10
              "
            />

            <div className="relative z-10 w-full max-w-[560px]">
              <CourseQuizBanner />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
