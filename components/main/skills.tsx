import { SkillText } from "@/components/sub/skill-text";
import { SkillCard } from "@/components/sub/skill-card";

import {
  PROGRAMMING_LANGUAGES,
  FRONTEND_CUSTOM,
  BACKEND_CUSTOM,
  DATA_SCIENCE_CUSTOM,
  DATABASES_CUSTOM,
  TOOLS_CUSTOM,
} from "@/constants";

export const Skills = () => {
  return (
    <section
      id="skills"
      style={{ transform: "scale(0.9)" }}
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden py-20"
    >
      <SkillText />

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6 px-6">
        {PROGRAMMING_LANGUAGES.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6">
        {FRONTEND_CUSTOM.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6">
        {BACKEND_CUSTOM.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6">
        {DATA_SCIENCE_CUSTOM.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6">
        {DATABASES_CUSTOM.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-6">
        {TOOLS_CUSTOM.map((s, i) => (
          <SkillCard key={s.skill_name} src={s.image} name={s.skill_name} width={s.width} height={s.height} index={i} />
        ))}
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
          >
            <source src="/videos/skills-bg.webm" type="video/webm" />
          </video>
        </div>
      </div>
    </section>
  );
};
