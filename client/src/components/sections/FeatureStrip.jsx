
import { features } from "../../data/features";
import SectionWatermark from "../common/SectionWatermark";

const FeatureStrip = () => {
  return (
    <section
      className="
        relative
        overflow-hidden
        px-6
        py-12
        bg-white
        dark:bg-slate-950
      "
    >
      <SectionWatermark
        icons={[
          "Sparkles",
          "Code2",
          "ShieldCheck",
          "Rocket",
          "Lightbulb",
          "Cpu",
          "Award",
          "GraduationCap",
          "Target",
        ]}
        intensity="strong"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div
          className="
            rounded-[32px]
            border
            border-emerald-100/80
            bg-emerald-50/40
            shadow-xl
            dark:border-emerald-900/50
            dark:bg-emerald-950/20
            dark:shadow-black/40
          "
        >
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >
            {features.map((item, index) => (
              <FeatureItem
                key={item.id || item.title || index}
                item={item}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ item }) => {
  return (
    <div
      className="
        group
        relative
        border-b
        border-emerald-100/70
        bg-emerald-50/30
        text-center
        hover:z-20
        hover:bg-emerald-100/70
        dark:border-emerald-900/40
        dark:bg-emerald-950/20
        dark:hover:bg-emerald-900/35
        lg:border-b-0
        lg:border-r
        lg:last:border-r-0
      "
    >
      {/* Main Feature Area */}
      <div
        className="
          flex
          min-h-[220px]
          flex-col
          items-center
          justify-center
          px-8
          py-10
        "
      >
        {/* Icon */}
        <div
          className="
            mb-5
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-2xl
            border
            border-emerald-100
            bg-emerald-50
            shadow-sm
            group-hover:border-emerald-200
            group-hover:bg-white
            dark:border-emerald-900/50
            dark:bg-emerald-950/40
            dark:group-hover:border-emerald-700
            dark:group-hover:bg-emerald-900/50
          "
        >
          <img
            src={item.icon}
            alt={item.title}
            className="h-12 w-12 object-contain"
            loading="lazy"
          />
        </div>

        {/* Title */}
        <h3
          className="
            text-2xl
            font-bold
            text-slate-900
            group-hover:text-emerald-700
            dark:text-white
            dark:group-hover:text-emerald-400
          "
        >
          {item.title}
        </h3>

        {/* Subtitle */}
        <p
          className="
            mt-2
            text-slate-600
            group-hover:text-slate-700
            dark:text-slate-400
            dark:group-hover:text-slate-300
          "
        >
          {item.subtitle}
        </p>

        {/* Hover Indicator */}
        <div
          className="
            mt-5
            h-1
            w-8
            rounded-full
            bg-gradient-to-r
            from-emerald-500
            to-teal-400
            opacity-0
            group-hover:opacity-100
          "
        />
      </div>

      {/* Expanding Description */}
      <div
        className="
          grid
          grid-rows-[0fr]
          group-hover:grid-rows-[1fr]
        "
      >
        <div className="overflow-hidden">
          <div
            className="
              mx-6
              border-t
              border-emerald-200/70
              px-2
              pb-7
              pt-5
              dark:border-emerald-800/50
            "
          >
            <p
              className="
                text-sm
                leading-6
                text-slate-600
                dark:text-slate-300
              "
            >
              {item.description}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div
        className="
          absolute
          bottom-0
          left-1/2
          h-[3px]
          w-0
          -translate-x-1/2
          bg-gradient-to-r
          from-emerald-500
          via-green-400
          to-teal-400
          group-hover:w-full
        "
      />
    </div>
  );
};

export default FeatureStrip;
