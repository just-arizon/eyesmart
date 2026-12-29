"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { Eye, ArrowUpRight } from "lucide-react";
import { useRouter } from "next/navigation";
export default function Appointment({ plan }: { plan: () => void }) {
  const router = useRouter();
  return (
    <motion.section {...reveal()} className="visit">
      <Eye aria-hidden="true" strokeWidth={0.6} />
      <div>
        <span className="label">Your appointment</span>
        <h2>Bring eye care to your community.</h2>
        <motion.p {...reveal(0.14)}>
       Host a screening at your school or workplace, or help fund an outreach.
      </motion.p>
      </div>

      <div className="lg:flex lg:gap-3 grid gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
              router.push("/partnerships")}
          }
          className=""
        >
         Partner With Us <ArrowUpRight />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={plan}
        >
         Request An Outreach <ArrowUpRight />
        </motion.button>
      </div>
    </motion.section>
  );
}
