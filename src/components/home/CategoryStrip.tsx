"use client";

import { motion } from "framer-motion";
import { reveal } from "./motion";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import type { Panel } from "./data";

export default function CategoryStrip({
  categories,
  show,
}: {
  categories: (Panel & { icon: LucideIcon })[];
  show: (item: Panel) => void;
}) {
  return (
    <section
      className="strip grid grid-cols-2 lg:grid-cols-4"
      aria-label="Products and services"
    >
      {categories.map((category, i) => {
        const Icon = category.icon;

        return (
          <motion.button
            key={category.name}
            {...reveal(i * 0.08, 18)}
            whileTap={{ scale: 0.96 }}
            onClick={() => show(category)}
          >
            <span>
              <Icon />
            </span>

            {category.name}

            <ArrowUpRight className="ml-auto" size={20} />
          </motion.button>
        );
      })}
    </section>
  );
}