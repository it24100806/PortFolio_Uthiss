"use client";

import Image from "next/image";
import { motion } from "framer-motion";

type Props = {
  src: string;
  name: string;
  width?: number;
  height?: number;
  index?: number;
};

export const SkillCard = ({ src, name, width = 80, height = 80, index = 0 }: Props) => {
  const delay = (index || 0) * 0.06;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, type: "spring", stiffness: 120 }}
      whileHover={{ scale: 1.03 }}
      className="w-[160px] h-[110px] bg-white/3 backdrop-blur-md border border-white/10 rounded-xl p-4 flex flex-col items-center justify-center gap-2 shadow-lg"
    >
      <div className="w-full flex items-center justify-center">
        <Image src={`/skills/${src}`} alt={name} width={width} height={height} />
      </div>
      <div className="text-sm text-gray-100 text-center">{name}</div>
    </motion.div>
  );
};
