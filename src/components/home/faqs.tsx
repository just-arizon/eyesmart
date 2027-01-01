"use client";
import { motion } from "framer-motion";
import { reveal } from "./motion";
import { useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import Image from "next/image";
const Photo = motion.create(Image);

const faqs = [
  {
    question: "How often should I have an eye exam?",
    answer:
      "There is no single schedule for everyone. Age, health, family history, symptoms and contact lens use can affect how often you need an exam. An eye-care professional can recommend a schedule for you.",
  },
  {
    question: "What happens during an eye exam?",
    answer:
      "An eye-care professional may ask about your health and vision, check how clearly you see, and examine your eyes. The tests depend on your needs and the type of exam.",
  },
  {
    question: "Do glasses make your eyes weaker?",
    answer:
      "No. Glasses help focus light so you can see more clearly; wearing them does not make your eyes physically weaker. If your vision or comfort changes, ask for your prescription to be checked.",
  },
  {
    question: "What should I bring to an eye appointment?",
    answer:
      "Bring the glasses or contact lens details you currently use, any previous prescription you have, a list of medicines, and questions or vision changes you want to discuss.",
  },
  {
    question: "When should I seek urgent eye care?",
    answer:
      "Sudden vision loss, a major sudden change in sight, severe eye pain or an eye injury should be assessed urgently. Contact a local eye-care professional or emergency service rather than waiting for a routine appointment.",
  },
];

export default function FAQs() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  return (
    <motion.section {...reveal()} className="care" id="care" aria-labelledby="faqs-title">
      <Photo
        initial={reduce ? false : { clipPath: "inset(0 0 22% 0 round 22px)" }}
        whileInView={{ clipPath: "inset(0 0 0% 0 round 22px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        src="/clinic.webp"
        width={1200}
        height={900}
        alt="An optometrist helping a visitor try on glasses"
        unoptimized
      />
      <div>
        <span className="label">FAQ</span>
        <h2 id="faqs-title">Frequently Asked Questions</h2>
        {faqs.map(({ question, answer }, i) => (
          <div key={question}>
            <h3>
              <button
                className="service"
                aria-expanded={active === i}
                aria-controls={"faq-" + i}
                onClick={() => setActive(active === i ? -1 : i)}
              >
                {question}
                <motion.span animate={{ rotate: active === i ? 45 : 0 }}>
                  <Plus size={20} />
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={"faq-" + i}
              aria-hidden={active !== i}
              initial={false}
              animate={{
                height: active === i ? "auto" : 0,
                opacity: active === i ? 1 : 0,
              }}
              transition={{ duration: reduce ? 0 : 0.32 }}
              style={{ overflow: "hidden" }}
            >
              <p>{answer}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
