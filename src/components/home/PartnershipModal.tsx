"use client";
import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import css from "../../styles/modules/Partnership.module.css";

const WHATSAPP = "2348119808229";
const EMAIL = "eyesmartvisionfoundation@gmail.com";

const content = {
  partner: {
    title: "Become a partner",
    legend: "Which best describes you?",
    subject: "Partnership enquiry",
    intro: "Hello EyeSmart, I would like to discuss a partnership. We are in this group:",
    options: [
      "Schools and educational institutions",
      "Corporate organisations",
      "Hospitals and healthcare providers",
      "Community organisations",
      "Development partners and sponsors",
    ],
  },
  support: {
    title: "Support our work",
    legend: "What would you like to support?",
    subject: "Supporting EyeSmart",
    intro: "Hello EyeSmart, I would like to ask about supporting your work in this area:",
    options: ["Prescription glasses", "Access to cataract surgery", "Outreach programmes"],
  },
};

export type EnquiryMode = keyof typeof content;

export default function PartnershipModal({
  mode,
  onClose,
}: {
  mode: EnquiryMode | null;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (mode && !dialog?.open) dialog?.showModal();
  }, [mode]);

  return (
    <dialog
      ref={ref}
      className={css.dialog}
      aria-labelledby="partnership-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close();
      }}
    >
      {mode && <Body key={mode} mode={mode} close={() => ref.current?.close()} />}
    </dialog>
  );
}

function Body({ mode, close }: { mode: EnquiryMode; close: () => void }) {
  const data = content[mode];
  const [choice, setChoice] = useState(data.options[0]);
  const message = encodeURIComponent(`${data.intro} ${choice}.`);
  const subject = encodeURIComponent(`${data.subject}: ${choice}`);

  return (
    <div className={css.dialogBody}>
      <button type="button" className={css.close} aria-label="Close" onClick={close}>
        <X />
      </button>
      <h2 id="partnership-dialog-title">{data.title}</h2>
      <fieldset>
        <legend>{data.legend}</legend>
        {data.options.map((option) => (
          <label key={option} className={css.option}>
            <input
              type="radio"
              name="enquiry"
              checked={choice === option}
              onChange={() => setChoice(option)}
            />
            {option}
          </label>
        ))}
      </fieldset>
      <a
        className={css.primary}
        href={`https://wa.me/${WHATSAPP}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        <MessageCircle size={20} aria-hidden="true" /> Continue with WhatsApp
      </a>
      <a className={css.outline} href={`mailto:${EMAIL}?subject=${subject}&body=${message}`}>
        <Mail size={20} aria-hidden="true" /> Send an email
      </a>
      <p>Your message opens ready to edit. Nothing is sent until you send it.</p>
    </div>
  );
}